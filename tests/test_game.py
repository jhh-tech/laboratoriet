"""Röktest i en riktig webbläsare. Kör från projektets rot:

    pip install playwright && playwright install chromium
    python tests/test_game.py
"""
import functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


REACH = """(() => { const s = new Set(['1,1']), q = [[1, 1]];
  while (q.length) { const [x, y] = q.pop(); for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) {
    const n = [x + a, y + b]; if (!solid(...n) && !s.has('' + n)) { s.add('' + n); q.push(n); } } }
  return emptyCells.every(c => s.has((c.x|0) + ',' + (c.y|0))); })()"""

EXIT = """(() => { for (let i = 0; i < 200; i++) { placeExit();
  if (![[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => MAP[door.y + b]?.[door.x + a] === 0)) return false; }
  return true; })()"""

# Simulerar rundor utan grafik och räknar monster i väggar och fångster genom väggar.
WALLS = """(() => { const render = renderScene, finish = end; renderScene = () => {};
  const r = { inWall: 0, stuck: 0, caughtThroughWall: 0 };
  end = (t, msg) => { const m = monsters.find(m => msg.startsWith(m.name)); if (m && !sees(m, player)) r.caughtThroughWall++; state = 'end'; };
  const cell = () => emptyCells[Math.random() * emptyCells.length | 0];
  for (let k = 0; k < 8; k++) { start(k % 4); let goal = cell(); const still = [0, 0, 0];
    for (let i = 0; i < 2000; i++) {
      if (state !== 'play') { state = 'play'; player.x = player.y = 1.5; monsters.forEach(m => { const c = cell(); m.x = c.x; m.y = c.y; m.target = null; }); }
      if (Math.hypot(goal.x - player.x, goal.y - player.y) < .3) goal = cell();
      const same = (player.x|0) === (goal.x|0) && (player.y|0) === (goal.y|0), n = same ? goal : nextStep(player, goal.x, goal.y);
      const d = Math.hypot(n.x - player.x, n.y - player.y) || 1; player.x += (n.x - player.x) / d * .03; player.y += (n.y - player.y) / d * .03;
      const old = monsters.map(m => [m.x, m.y]); update(.033);
      monsters.forEach((m, j) => { const b = BODY[m.type] - .02;
        for (let q = 0; q < 12; q++) if (solid(Math.floor(m.x + Math.cos(q * .5236) * b), Math.floor(m.y + Math.sin(q * .5236) * b))) { r.inWall++; break; }
        still[j] = Math.hypot(m.x - old[j][0], m.y - old[j][1]) < .001 ? still[j] + 1 : 0; if (still[j] === 90) r.stuck++; }); } }
  renderScene = render; end = finish; return r; })()"""


def main():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        c = b.new_context(viewport={"width": 390, "height": 780})
        g, errors = c.new_page(), []
        g.on("pageerror", lambda e: errors.append(str(e)))
        g.goto(f"http://127.0.0.1:{srv.server_port}/")
        g.evaluate("navigator.serviceWorker.ready.then(() => 1)")
        g.click("text=Medel")
        assert g.evaluate("state") == "play"
        assert g.evaluate(REACH), "någon golvruta går inte att nå"
        assert g.evaluate(EXIT), "utgången går inte att nå"
        r = g.evaluate(WALLS)
        assert not any(r.values()), r
        g.evaluate("""start(3); monsters.forEach(m => m.sleepTimer = 99); hasKey = true;
          (() => { const [a, b] = [[1,0],[-1,0],[0,1],[0,-1]].find(([a, b]) => MAP[door.y + b]?.[door.x + a] === 0);
          player.x = door.x + .5 + a * .76; player.y = door.y + .5 + b * .76; })()""")
        g.wait_for_function("document.getElementById('title').textContent === 'Du klarade dig!'", timeout=15000)
        srv.shutdown(); srv.server_close()
        g.reload(); g.click("text=Medel")
        assert g.evaluate("state") == "play", "startar inte offline"
        assert not errors, errors
        b.close()
    print("Allt OK")


if __name__ == "__main__":
    main()
