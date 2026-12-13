# Reads the official NIBIRU map and finds what stands up in 3D: trees, the pink stalls and buildings,
# the purple letter signs, the planets, the sea, the NIBIRU lettering and where people can walk.
# Written at Hackstage on 13 December 2026 for the new 3D (nq3d.js). Input: harta.webp. Output: nq3d-map.json.
import sys, json, base64, pathlib
import cv2, numpy as np

src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]); dbg = sys.argv[3] if len(sys.argv) > 3 else None
im = cv2.imread(str(src)); H0, W0 = im.shape[:2]
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); h, s, v = cv2.split(hsv)
k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
rnd = lambda x: round(float(x), 1)


def hexcol(x, y, r=2):
    p = im[max(0, y - r):y + r + 1, max(0, x - r):x + r + 1].reshape(-1, 3).mean(0)
    return '#%02x%02x%02x' % (int(p[2]), int(p[1]), int(p[0]))


# the sea: pale blue on the right edge
sea = ((h >= 88) & (h <= 112) & (s >= 25) & (v >= 170)).astype(np.uint8) * 255
sea = cv2.morphologyEx(sea, cv2.MORPH_OPEN, k(9)); sea = cv2.morphologyEx(sea, cv2.MORPH_CLOSE, k(25))
n, lab, st, _ = cv2.connectedComponentsWithStats(sea)
sea_poly = []
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] < 40000: continue
    m = (lab == i).astype(np.uint8) * 255
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    for c in cs:
        c = cv2.approxPolyDP(c, 4, True).reshape(-1, 2)
        sea_poly.append([[int(x), int(y)] for x, y in c])

# trees: the olive crowns, packed as circles from the widest outwards
olive = ((h >= 22) & (h <= 48) & (s >= 55) & (v >= 90) & (v <= 215)).astype(np.uint8) * 255
olive = cv2.morphologyEx(olive, cv2.MORPH_OPEN, k(5)); olive = cv2.morphologyEx(olive, cv2.MORPH_CLOSE, k(5))
dist = cv2.distanceTransform(olive, cv2.DIST_L2, 5)
trees = []
d2 = dist.copy()
while len(trees) < 4000:
    _, mx, _, (x, y) = cv2.minMaxLoc(d2)
    if mx < 5.5: break
    r = min(mx, 26)
    trees.append([int(x), int(y), rnd(r), hexcol(x, y)])
    cv2.circle(d2, (x, y), int(r * 1.15) + 1, 0, -1)

# the purple letter signs (A, B, C ... as on the official map)
purple = ((h >= 138) & (h <= 168) & (s >= 140) & (v >= 70) & (v <= 165)).astype(np.uint8) * 255
purple = cv2.morphologyEx(purple, cv2.MORPH_CLOSE, k(7))
cs, _ = cv2.findContours(purple, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
signs = []
for c in cs:
    a = cv2.contourArea(c)
    if a < 180: continue
    (x, y), r = cv2.minEnclosingCircle(c)
    if r < 9 or r > 36 or a / (np.pi * r * r) < .62: continue
    signs.append([int(x), int(y), rnd(r)])

# the pink stalls and buildings. Stalls are pale pink with white awning stripes, so the stripes are closed up first.
# A rectangle becomes a stall (a long row is cut into single stalls) or a building; other shapes are raised as they are.
pinkish = ((h >= 140) & (h <= 178) & (s >= 22) & (v >= 140)).astype(np.uint8) * 255
pinkish[cv2.dilate(purple, k(5)) > 0] = 0
pinkish = cv2.morphologyEx(pinkish, cv2.MORPH_CLOSE, k(7)); pinkish = cv2.morphologyEx(pinkish, cv2.MORPH_OPEN, k(5))
cs, _ = cv2.findContours(pinkish, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
blocks = []; rounds = []; stalls = []; tents = []
for c in cs:
    a = cv2.contourArea(c)
    if a < 140 or a > 60000: continue
    x, y, w, hh = cv2.boundingRect(c)
    if min(w, hh) < 8: continue
    per = cv2.arcLength(c, True); circ = 4 * np.pi * a / (per * per + 1e-6)
    (rx, ry), rr = cv2.minEnclosingCircle(c)
    if a > 1400 and circ > .78 and a / (np.pi * rr * rr) > .72:      # round tents and domes stand up as round roofs
        rounds.append([int(rx), int(ry), rnd(rr)]); continue
    (cx, cy), (rw, rh), ang = cv2.minAreaRect(c)
    fill = a / max(1.0, rw * rh)
    if rw < rh: rw, rh, ang = rh, rw, ang + 90                          # rw is the long side, ang its direction in degrees
    if fill > .72 and rh >= 9:
        sat = float(np.median(s[max(0, int(cy) - 3):int(cy) + 4, max(0, int(cx) - 3):int(cx) + 4]))
        if cy < 300 and rw < 90:                                          # the camping: little striped tents
            tents.append([int(cx), int(cy), rnd(rw), rnd(rh), rnd(np.radians(ang))]); continue
        if rh <= 70 and a < 14000:                                        # a row of market stalls with striped awnings
            n = max(1, int(round(rw / 52)))
            stalls.append([int(cx), int(cy), rnd(rw), rnd(rh), rnd(np.radians(ang)), n]); continue
        blocks.append({'p': cv2.boxPoints(((cx, cy), (rw, rh), ang)).astype(int).tolist(), 'h': rnd(16 + min(26, np.sqrt(a) * .2)), 'box': 1}); continue
    pp = cv2.approxPolyDP(c, 1.8 if a < 2500 else 2.6, True).reshape(-1, 2)
    if len(pp) < 3: continue
    blocks.append({'p': [[int(px), int(py)] for px, py in pp], 'h': rnd(12 + min(26, np.sqrt(a) * .26))})

# parasols (tan octagons on the alleys) and the big four-pointed sun sails in the camping and the plazas
tan = ((h >= 8) & (h <= 26) & (s >= 48) & (s <= 130) & (v >= 160) & (v <= 242)).astype(np.uint8) * 255
tan = cv2.morphologyEx(tan, cv2.MORPH_OPEN, k(3)); tan = cv2.morphologyEx(tan, cv2.MORPH_CLOSE, k(5))
cs, _ = cv2.findContours(tan, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
parasols = []; sails = []
for c in cs:
    a = cv2.contourArea(c)
    if a < 220: continue
    (rx, ry), rr = cv2.minEnclosingCircle(c)
    fill = a / (np.pi * rr * rr)
    if 9 <= rr <= 26 and fill > .5: parasols.append([int(rx), int(ry), rnd(rr)])
    elif 26 < rr <= 60 and .2 < fill <= .62:
        (cx, cy), (rw, rh), ang = cv2.minAreaRect(c)
        sails.append([int(rx), int(ry), rnd(rr), rnd(np.radians(ang))])

# the planets in the park: round colourful shapes on the lawn on the left
lawnish = ((h >= 45) & (h <= 70) & (s >= 50)) | (s < 35)
odd = (~lawnish & (v > 60)).astype(np.uint8) * 255
odd[:, 900:] = 0; odd[:780, :] = 0; odd[1560:, :] = 0
odd[olive > 0] = 0; odd[purple > 0] = 0
odd = cv2.morphologyEx(odd, cv2.MORPH_CLOSE, k(9)); odd = cv2.morphologyEx(odd, cv2.MORPH_OPEN, k(9))
cs, _ = cv2.findContours(odd, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
planets = []
for c in cs:
    a = cv2.contourArea(c)
    if a < 1500: continue
    (x, y), r = cv2.minEnclosingCircle(c)
    if r < 22 or r > 75 or a / (np.pi * r * r) < .55: continue
    planets.append([int(x), int(y), rnd(r * .95)])

# the NIBIRU lettering in the top right: dark letters raised as one sign
logo = ((v < 70)).astype(np.uint8) * 255
mask = np.zeros_like(logo); mask[120:360, 1260:1980] = 255; logo &= mask
cs, hier = cv2.findContours(logo, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
letters = []
if hier is not None:
    for i, c in enumerate(cs):
        if hier[0][i][3] != -1: continue
        if cv2.contourArea(c) < 120: continue
        outer = cv2.approxPolyDP(c, 1.2, True).reshape(-1, 2).tolist()
        holes = []
        j = hier[0][i][2]
        while j != -1:
            if cv2.contourArea(cs[j]) > 30: holes.append(cv2.approxPolyDP(cs[j], 1.2, True).reshape(-1, 2).tolist())
            j = hier[0][j][0]
        letters.append({'p': outer, 'holes': holes})

# where people can stand, on a 4-pixel grid stored as bits: 'path' = the sand-coloured alleys, 'lawn' = grass.
# Trees, stalls, signs and water are left out of both.
G = 4
path = ((s < 60) & (v > 200)).astype(np.uint8) * 255
lawn = ((h >= 45) & (h <= 70) & (s >= 50) & (v > 190)).astype(np.uint8) * 255
for m in (olive, pinkish, purple, sea):
    dm = cv2.dilate(m, k(7)) > 0
    path[dm] = 0; lawn[dm] = 0
def grid(m):
    g = cv2.resize(m, (W0 // G, H0 // G), interpolation=cv2.INTER_AREA) > 150
    return base64.b64encode(np.packbits(g.astype(np.uint8), axis=None).tobytes()).decode()

data = {'w': W0, 'h': H0, 'trees': trees, 'blocks': blocks, 'rounds': rounds, 'stalls': stalls, 'tents': tents, 'parasols': parasols, 'sails': sails, 'signs': signs, 'planets': planets, 'sea': sea_poly,
        'letters': letters, 'grid': {'g': G, 'w': W0 // G, 'h': H0 // G, 'path': grid(path), 'lawn': grid(lawn)}}
out.write_text(json.dumps(data, separators=(',', ':')), encoding='utf-8')
print('trees', len(trees), 'blocks', len(blocks), 'rounds', len(rounds), 'stalls', len(stalls), sum(x[5] for x in stalls), 'tents', len(tents), 'parasols', len(parasols), 'sails', len(sails), 'signs', len(signs), 'planets', len(planets), 'sea', len(sea_poly), 'letters', len(letters), 'KB', out.stat().st_size // 1024)

if dbg:
    d = (im * .45).astype(np.uint8)
    for x, y, r, c in trees: cv2.circle(d, (x, y), int(r), (60, 200, 60), 1)
    for b in blocks: cv2.polylines(d, [np.array(b['p'])], True, (255, 0, 255), 1)
    for x, y, r in signs: cv2.circle(d, (x, y), int(r), (0, 255, 255), 2)
    for x, y, r in planets: cv2.circle(d, (x, y), int(r), (0, 140, 255), 3)
    for x, y, r in rounds: cv2.circle(d, (x, y), int(r), (255, 255, 0), 3)
    for x, y, L, W, a, n in stalls: cv2.polylines(d, [cv2.boxPoints(((x, y), (L, W), np.degrees(a))).astype(int)], True, (0, 255, 0), 2)
    for x, y, L, W, a in tents: cv2.polylines(d, [cv2.boxPoints(((x, y), (L, W), np.degrees(a))).astype(int)], True, (255, 128, 0), 2)
    for x, y, r in parasols: cv2.circle(d, (x, y), int(r), (0, 200, 255), 2)
    for x, y, r, a in sails: cv2.circle(d, (x, y), int(r), (0, 90, 255), 3)
    for p in sea_poly: cv2.polylines(d, [np.array(p)], True, (255, 160, 0), 3)
    for L in letters: cv2.polylines(d, [np.array(L['p'])], True, (255, 255, 255), 2)
    cv2.imwrite(dbg, cv2.resize(d, (1120, 900)))
