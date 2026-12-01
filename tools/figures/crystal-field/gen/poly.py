import numpy as np, sys
th, ph = np.radians(72), np.radians(118)
v = np.array([np.sin(th)*np.sin(ph), -np.sin(th)*np.cos(ph), np.cos(th)])
def solid(name, V, F):
    V = np.array(V, float); c = V.mean(0)
    vis = []
    for f in F:
        p = V[list(f)]
        n = np.cross(p[1]-p[0], p[2]-p[0])
        if np.dot(n, p[0]-c) < 0: n = -n
        vis.append(np.dot(n, v) > 1e-9)
    edges = {}
    for i, f in enumerate(F):
        for a, b in zip(f, f[1:]+f[:1]):
            e = tuple(sorted((a, b))); edges.setdefault(e, []).append(vis[i])
    fmt = lambda p: "(%.3f,%.3f,%.3f)" % tuple(p)
    out = [f"% {name}: faces visible {vis}"]
    for i, f in enumerate(F):
        if vis[i]:
            out.append(r"\fill[solidfill] " + " -- ".join(fmt(V[k]) for k in f) + " -- cycle;")
    for e, vs in edges.items():
        st = "front" if any(vs) else "back"
        out.append(rf"\draw[{st}] {fmt(V[e[0]])} -- {fmt(V[e[1]])};")
    return "\n".join(out)
R = 1.0
tri = [(R*np.cos(a), R*np.sin(a), 0) for a in np.radians([-115, 5, 125])]
print(solid("C3 pyramid", tri+[(0,0,2.0)], [[0,1,2],[0,1,3],[1,2,3],[2,0,3]]))
s=0.62; h=1.7
sq=[(-s,-s,0),(s,-s,0),(s,s,0),(-s,s,0)]
print(solid("D4 prism", sq+[(x,y,h) for x,y,_ in sq], [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]))
R=1.05; a=R*np.sqrt(3); ht=a*np.sqrt(2/3)
tri=[(R*np.cos(t), R*np.sin(t), 0) for t in np.radians([-80, 40, 160])]
print("% tetra height", ht)
print(solid("T tetrahedron", tri+[(0,0,ht)], [[0,1,2],[0,1,3],[1,2,3],[2,0,3]]))
r=1.0
c,s_=np.cos(np.radians(40)),np.sin(np.radians(40))
O=[(r*c,r*s_,0),(-r*c,-r*s_,0),(-r*s_,r*c,0),(r*s_,-r*c,0),(0,0,r),(0,0,-r)]
F=[[i,j,k] for i in (0,1) for j in (2,3) for k in (4,5)]
print(solid("O octahedron", O, F))
