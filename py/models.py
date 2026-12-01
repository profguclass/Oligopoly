"""과점시장 모형 시뮬레이터 (IO Ch.01). 브라우저의 Pyodide에서 실행됩니다."""
import io, json, base64
import numpy as np
import matplotlib
matplotlib.use("AGG")
import matplotlib.pyplot as plt

QAX, PAX = 200, 150  # 고정 축 범위
PU, OR = "#15803d", "#84cc16"  # 등이윤곡선 색: 초록 계열 (기업1 진한 초록, 기업2 연두)
AM = "#d97706"  # 강조점(담합점·스타켈베르크 균형)
C1, C2, C3, GR = "#2563eb", "#dc2626", "#16a34a", "#6b7280"
plt.rcParams.update({"axes.grid": True, "grid.alpha": .25, "axes.spines.top": False,
                     "axes.spines.right": False, "font.size": 9})


def _out(fig, rows, note=""):
    buf = io.BytesIO()
    fig.tight_layout()
    fig.savefig(buf, format="png", dpi=110)
    plt.close(fig)
    return json.dumps({"img": base64.b64encode(buf.getvalue()).decode(),
                       "rows": rows, "note": note})


def _f(x, k=2):
    return f"{x:,.{k}f}"


# ---------------------------------------------------------------- 쿠르노
def cournot_eq(a, b, c1, c2):
    q1 = (a - 2 * c1 + c2) / (3 * b)
    q2 = (a - 2 * c2 + c1) / (3 * b)
    if q1 < 0:
        q1, q2 = 0.0, max((a - c2) / (2 * b), 0)
    elif q2 < 0:
        q2, q1 = 0.0, max((a - c1) / (2 * b), 0)
    return q1, q2


def cournot(a=100, b=1, c1=10, c2=10, **_):
    br1 = lambda q2: np.maximum((a - c1) / (2 * b) - q2 / 2, 0)
    br2 = lambda q1: np.maximum((a - c2) / (2 * b) - q1 / 2, 0)
    q1e, q2e = cournot_eq(a, b, c1, c2)
    P = a - b * (q1e + q2e)
    pi1, pi2 = (P - c1) * q1e, (P - c2) * q2e
    # 담합(대칭 비용일 때의 균등 분할, 비용이 다르면 낮은 비용 기업이 독점 생산)
    cm = min(c1, c2)
    Qm = (a - cm) / (2 * b)
    if c1 == c2:
        qm1 = qm2 = Qm / 2
    elif c1 < c2:
        qm1, qm2 = Qm, 0
    else:
        qm1, qm2 = 0, Qm
    Pm = a - b * Qm
    pim1, pim2 = (Pm - c1) * qm1, (Pm - c2) * qm2

    fig, ax = plt.subplots(1, 3, figsize=(11, 4.4))
    qmax = (a - min(c1, c2)) / b
    g = np.linspace(0, QAX, 200)
    A = ax[0]
    A.plot(br1(g), g, color=C1, lw=3.5, label="R1 (firm 1 best response)")
    A.plot(g, br2(g), color=C2, lw=3.5, label="R2 (firm 2 best response)")
    A.plot(q1e, q2e, "o", color="k", ms=9, label="Cournot-Nash")
    A.plot(qm1, qm2, "*", color=C3, ms=13, label="cartel")
    A.set_xlim(0, QAX); A.set_ylim(0, QAX)
    A.set_xlabel("q1"); A.set_ylabel("q2"); A.set_title("Best responses & equilibrium")
    A.legend(fontsize=7)

    # 담합 이탈
    B = ax[1]
    g1 = np.linspace(0, QAX, 200)
    dev = (a - b * (g1 + qm2) - c1) * g1
    B.plot(g1, dev, color=C1)
    qd = float(br1(qm2))
    B.plot(qm1, pim1, "*", color=C3, ms=13, label=f"cartel q1={_f(qm1)}")
    B.plot(qd, (a - b * (qd + qm2) - c1) * qd, "o", color=C2, ms=8,
           label=f"best deviation q1={_f(qd)}")
    B.set_xlim(0, QAX); B.set_ylim(-3000, 4000)
    B.set_xlabel("q1"); B.set_ylabel("profit of firm 1 (q2 at cartel level)")
    B.set_title("Why collusion collapses"); B.legend(fontsize=7)

    # 비교
    C = ax[2]
    Qc = (a - min(c1, c2)) / b
    labs = ["Competition", "Cournot", "Monopoly"]
    tot = [0, pi1 + pi2, Qm * (Pm - cm)]
    C.bar(labs, tot, color=[GR, C1, C3])
    for i, v in enumerate(tot):
        C.text(i, v, _f(v, 1), ha="center", va="bottom", fontsize=8)
    C.set_ylim(0, 8000); C.set_title("Total profit")

    dev_gain = (a - b * (qd + qm2) - c1) * qd - pim1
    rows = [("쿠르노 균형 생산량 $(q_1^*,q_2^*)$", f"{_f(q1e)}, {_f(q2e)}"),
            ("균형 가격 $P^*$", _f(P)),
            ("균형 이윤 $(\\pi_1^*,\\pi_2^*)$", f"{_f(pi1)}, {_f(pi2)}"),
            ("담합 생산량 $(q_1^m,q_2^m)$", f"{_f(qm1)}, {_f(qm2)}"),
            ("담합 가격", _f(Pm)),
            ("담합 이윤 $(\\pi_1^m,\\pi_2^m)$", f"{_f(pim1)}, {_f(pim2)}"),
            ("담합 이탈 시 기업 1의 추가 이득 $\\Delta\\pi_1$", _f(dev_gain))]
    note = (r"대칭 비용의 담합점에서 $\partial\pi_1/\partial q_1 = b\,q_2^m > 0$이므로 기업 1은 생산량을 늘릴 유인이 있어요."
            if c1 == c2 and Qm > 0 else "비용이 다르면 이 예에서는 저비용 기업에 담합 수량을 배정해요. 기업 1의 이탈 유인은 표의 추가 이득으로 확인하세요.")
    return _out(fig, rows, note)


# ------------------------------------------------------------- 베르트랑
def bertrand(a=100, b=1, c1=10, c2=10, p1_0=80, p2_0=75, eps=2, rounds=80):
    cm = min(c1, c2)
    p1, p2 = float(p1_0), float(p2_0)
    h1, h2 = [p1], [p2]
    for t in range(int(rounds)):
        if t % 2 == 0:
            tgt = p2 - eps
            p1 = tgt if tgt >= c1 else (c1 if p2 > c1 else p1)
        else:
            tgt = p1 - eps
            p2 = tgt if tgt >= c2 else (c2 if p1 > c2 else p2)
        h1.append(p1); h2.append(p2)
    # 비용 비대칭: 저비용 기업의 독점가격과 고비용 기업의 진입 한계 중 작은 값.
    if c1 == c2:
        pe, win = c1, "tie"
    else:
        pe, win = min(max(c1, c2), (a + cm) / 2), "기업 1" if c1 < c2 else "기업 2"
    Qe = max((a - pe) / b, 0)
    pr = (pe - cm) * Qe if c1 != c2 else 0

    fig, ax = plt.subplots(1, 2, figsize=(10.5, 4.2))
    ax[0].plot(h1, "-o", ms=3, color=C1, label="p1")
    ax[0].plot(h2, "-o", ms=3, color=C2, label="p2")
    ax[0].axhline(c1, color=C1, ls=":", lw=1); ax[0].axhline(c2, color=C2, ls=":", lw=1)
    ax[0].set_xlim(0, 150); ax[0].set_ylim(0, PAX)
    ax[0].set_xlabel("round"); ax[0].set_ylabel("price"); ax[0].legend()
    ax[0].set_title("Undercutting war (dotted = marginal cost)")
    # 기업 1의 이윤 함수 (p2 고정)
    pg = np.linspace(0, PAX, 600)
    p2f = p2
    D = np.maximum((a - pg) / b, 0)
    share = np.where(pg < p2f, 1.0, np.where(pg == p2f, .5, 0.0))
    ax[1].plot(pg, (pg - c1) * D * share, color=C1)
    ax[1].axvline(p2f, color=C2, ls="--", lw=1, label=f"rival price = {_f(p2f, 1)}")
    ax[1].set_xlim(0, PAX); ax[1].set_ylim(-2000, 4000)
    ax[1].set_xlabel("p1"); ax[1].set_ylabel("profit of firm 1")
    ax[1].set_title("Firm 1 profit given p2 (discontinuous)"); ax[1].legend(fontsize=8)
    rows = [("최종 가격 $(p_1,p_2)$", f"{_f(h1[-1])}, {_f(h2[-1])}"),
            ("이론적 기준 가격", _f(pe)),
            ("기준 가격의 이윤 합계", _f(pr)),
            ("이론에서 공급하는 기업", "두 기업" if win == "tie" else win)]
    return _out(fig, rows, "비용이 같으면 이론상 양쪽 가격은 한계비용이고 이윤은 0이에요. 인하 폭이 정해진 그래프는 두 가격이 꼭 일치하지는 않아요. 비용이 다르면 표는 저비용 기업의 독점가격과 상대 한계비용 중 작은 값을 보여 줘요. 동률로 수요를 나눌 때 상대 비용에 해당하는 값은 바로 아래에서 접근하는 극한이에요.")


# --------------------------------------------------------- 스타켈베르크
def _stackelberg_quantities(a, b, c1, c2):
    cutoff = max((a - c2) / b, 0)
    follower = lambda q: max((cutoff - q) / 2, 0)
    interior = min(max((a - 2 * c1 + c2) / (2 * b), 0), cutoff)
    monopoly = max((a - c1) / (2 * b), cutoff)
    leader = max((interior, monopoly), key=lambda q: (a - b * (q + follower(q)) - c1) * q)
    return leader, follower(leader)


def stackelberg(a=100, b=1, c1=10, c2=10):
    q1c, q2c = cournot_eq(a, b, c1, c2)
    q1s, q2s = _stackelberg_quantities(a, b, c1, c2)
    Pc, Ps = a - b * (q1c + q2c), a - b * (q1s + q2s)
    pic = ((Pc - c1) * q1c, (Pc - c2) * q2c)
    pis = ((Ps - c1) * q1s, (Ps - c2) * q2s)
    qmax = (a - min(c1, c2)) / b
    g = np.linspace(0.01, QAX, 600)
    fig, ax = plt.subplots(1, 2, figsize=(10.5, 4.4))
    A = ax[0]
    A.plot(np.maximum((a - c1) / (2 * b) - g / 2, 0), g, color=C1, lw=3.5, label="R1")
    A.plot(g, np.maximum((a - c2) / (2 * b) - g / 2, 0), color=C2, lw=3.5, label="R2 (follower)")
    for k, ls in ((pic[0], "--"), (pis[0], "-")):
        y = (a - c1) / b - g - k / (b * g)
        A.plot(g[y >= 0], y[y >= 0], color=PU, ls=ls, lw=1.2,
               label=f"iso-profit of 1 = {_f(k, 0)}")
    A.plot(q1c, q2c, "o", color="k", label="Cournot")
    A.plot(q1s, q2s, "*", color=AM, ms=13, label="Stackelberg")
    A.set_xlim(0, QAX); A.set_ylim(0, QAX); A.set_xlabel("q1 (leader)"); A.set_ylabel("q2")
    A.set_title("Leader picks the best point on R2"); A.legend(fontsize=7)
    B = ax[1]
    x = np.arange(2); w = .35
    B.bar(x - w / 2, pic, w, label="Cournot", color=GR)
    B.bar(x + w / 2, pis, w, label="Stackelberg", color=C3)
    B.set_xticks(x, ["leader (1)", "follower (2)"]); B.set_ylim(0, 4000); B.legend(); B.set_title("Profits")
    rows = [("스타켈베르크 $(q_1^S,q_2^S)$", f"{_f(q1s)}, {_f(q2s)}"),
            ("가격 $P^S$", _f(Ps)), ("이윤 $(\\pi_1^S,\\pi_2^S)$", f"{_f(pis[0])}, {_f(pis[1])}"),
            ("쿠르노 이윤 $(\\pi_1^C,\\pi_2^C)$", f"{_f(pic[0])}, {_f(pic[1])}"),
            ("선도자 이점 $\\pi_1^S-\\pi_1^C$", _f(pis[0] - pic[0]))]
    return _out(fig, rows, "선도자는 추종자의 반응함수 위에서 가장 높은 등이윤곡선에 닿는 점을 고릅니다. 수량은 전략적 대체재라서 먼저 움직이는 쪽이 유리합니다.")


# -------------------------------------------------------------- 차별화
def differentiated(alpha=100, beta=1.0, gamma=0.6, c=10, ratio=None):
    gamma = min(gamma, beta * 0.999) if ratio is None else ratio * beta
    den = beta ** 2 - gamma ** 2
    a, b, d = alpha / (beta + gamma), beta / den, gamma / den
    pB = (a + b * c) / (2 * b - d)
    qB = a - (b - d) * pB
    piB = (pB - c) * qB
    qC = (alpha - c) / (2 * beta + gamma)
    pC = alpha - (beta + gamma) * qC
    piC = (pC - c) * qC
    # 순차 가격경쟁 (기업 1 선도)
    A_ = a - (b - d) * c
    m1s = A_ * (1 + d / (2 * b)) / (2 * (b - d ** 2 / (2 * b)))
    m2s = (A_ + d * m1s) / (2 * b)
    p1s, p2s = c + m1s, c + m2s
    pi1s, pi2s = m1s * (A_ - b * m1s + d * m2s), b * m2s ** 2

    fig, ax = plt.subplots(1, 3, figsize=(11, 4.4))
    A = ax[0]
    pg = np.linspace(0, PAX, 100)
    A.plot((a + b * c) / (2 * b) + d / (2 * b) * pg, pg, color=C1, lw=3.5, label="R1(p2)")
    A.plot(pg, (a + b * c) / (2 * b) + d / (2 * b) * pg, color=C2, lw=3.5, label="R2(p1)")
    A.plot(pB, pB, "o", color="k", label="Bertrand-Nash")
    A.plot(p1s, p2s, "*", color=C3, ms=13, label="firm 1 moves first")
    A.set_xlim(0, PAX); A.set_ylim(0, PAX)
    A.set_xlabel("p1"); A.set_ylabel("p2"); A.set_title("Prices: strategic complements")
    A.legend(fontsize=7)
    gs = np.linspace(0, .98, 50) * beta
    pbs, pcs, ibs, ics = [], [], [], []
    for g_ in gs:
        dn = beta ** 2 - g_ ** 2
        a_, b_, d_ = alpha / (beta + g_), beta / dn, g_ / dn
        p_ = (a_ + b_ * c) / (2 * b_ - d_); q_ = a_ - (b_ - d_) * p_
        pbs.append(p_); ibs.append((p_ - c) * q_)
        q2_ = (alpha - c) / (2 * beta + g_); pp = alpha - (beta + g_) * q2_
        pcs.append(pp); ics.append((pp - c) * q2_)
    ax[1].plot(gs / beta, pbs, color=C1, label="Bertrand")
    ax[1].plot(gs / beta, pcs, color=C2, label="Cournot")
    ax[1].axvline(gamma / beta, color=GR, ls=":")
    ax[1].set_xlim(0, 1); ax[1].set_ylim(0, PAX)
    ax[1].set_xlabel("substitutability γ/β"); ax[1].set_ylabel("price"); ax[1].legend()
    ax[1].set_title("Price: Bertrand < Cournot")
    ax[2].plot(gs / beta, ibs, color=C1, label="Bertrand")
    ax[2].plot(gs / beta, ics, color=C2, label="Cournot")
    ax[2].axvline(gamma / beta, color=GR, ls=":")
    ax[2].set_xlim(0, 1); ax[2].set_ylim(0, 7000)
    ax[2].set_xlabel("substitutability γ/β"); ax[2].set_ylabel("profit per firm")
    ax[2].legend(); ax[2].set_title("Profit shrinks as goods get closer")
    rows = [("수요계수 $(a,b,d)$", f"{_f(a)}, {_f(b, 3)}, {_f(d, 3)}"),
            ("베르트랑 가격 / 기업당 이윤", f"{_f(pB)} / {_f(piB)}"),
            ("쿠르노 가격 / 기업당 이윤", f"{_f(pC)} / {_f(piC)}"),
            ("순차 가격: 선도자 $p_1$ / 후발자 $p_2$", f"{_f(p1s)} / {_f(p2s)}"),
            ("순차 가격 이윤 (선도자, 후발자)", f"{_f(pi1s)}, {_f(pi2s)}")]
    note = ("대체재이고 수요가 양수이면 가격경쟁에서 가격이 더 낮고, 순차 가격경쟁에서는 후발자가 더 높은 이윤을 얻어요."
            if gamma > 0 and alpha > c else "교차효과가 없거나 거래량이 0이면 두 경쟁 방식의 결과는 같고, 순차 가격경쟁에서도 후발자 이점이 없어요.")
    return _out(fig, rows, note)


# ---------------------------------------------------------------- 진입
def substitution(d=.5, c=0):
    a, fixed_b, fixed_s = 12, 2, 1.5
    b_at_fixed_s = fixed_s + d
    price = lambda b, cross: (a + b * c) / (2 * b - cross)
    p_b, p_s = price(fixed_b, d), price(b_at_fixed_s, d)
    fig, (A, B) = plt.subplots(1, 2, figsize=(10.5, 4.2))
    other = np.linspace(0, 12, 160)
    A.plot(other, (a + fixed_b * c + d * other) / (2 * fixed_b), color=C2, lw=2, label="fixed b = 2")
    A.plot(other, (a + b_at_fixed_s * c + d * other) / (2 * b_at_fixed_s), "--", color=C1, lw=2, label="fixed s = 1.5")
    A.plot(other, other, ":", color=GR, label="p1 = p2")
    A.scatter([p_b, p_s], [p_b, p_s], c=[C2, C1], s=[58, 25], zorder=3)
    A.set(xlim=(0, 12), ylim=(0, 12), xlabel="Rival price p2", ylabel="Best response p1", title="Best response and equilibrium")
    A.legend(fontsize=8)
    cross = np.linspace(0, 1.9, 160)
    B.plot(cross, price(fixed_b, cross), color=C2, lw=2, label="fixed b = 2")
    B.plot(cross, price(fixed_s + cross, cross), "--", color=C1, lw=2, label="fixed s = 1.5")
    B.axvline(d, color=GR, ls=":")
    B.scatter([d, d], [p_b, p_s], c=[C2, C1], s=[58, 25], zorder=3)
    B.set(xlim=(0, 2), ylim=(0, 12), xlabel="Cross-price effect d", ylabel="Equilibrium price", title="What changes when d increases?")
    B.legend(fontsize=8)
    rows = [("자기가격 효과 고정: 균형가격", _f(p_b)),
            ("자기가격 효과 고정: 시장수요 기울기 $b-d$", _f(fixed_b - d)),
            ("시장수요 고정: 균형가격", _f(p_s)),
            ("시장수요 고정: 시장수요 기울기 $s$", _f(fixed_s))]
    return _out(fig, rows, "빨강은 자기가격 효과를 고정해 시장수요도 바뀌는 비교예요. 파랑은 시장수요를 그대로 유지해 대체성만 바꾸는 비교예요.")


# ---------------------------------------------------------------- 진입
def pricelead(markup=3, cross=1.2):
    a, b, d = 12, 2, cross
    follower = lambda m: (a + d * m) / (2 * b)
    leader_profit = lambda m: m * (a - b * m + d * follower(m))
    follower_profit = lambda m: b * follower(m) ** 2
    optimum = a * (1 + d / (2 * b)) / (2 * (b - d ** 2 / (2 * b)))
    fig, (A, B) = plt.subplots(1, 2, figsize=(10.5, 4.2))
    g = np.linspace(0, 6, 160)
    A.plot(g, follower(g), color=C2, lw=2, label="Follower best response")
    A.plot(g, g, ":", color=GR, label="Equal markups")
    A.scatter(markup, follower(markup), c="black", zorder=3)
    A.scatter(optimum, follower(optimum), marker="*", c=AM, s=125, zorder=4)
    A.set(xlim=(0, 6), ylim=(0, 6), xlabel="Leader markup", ylabel="Follower markup", title="Follower reacts to leader's choice")
    A.legend(fontsize=8)
    B.plot(g, leader_profit(g), color=C1, lw=2, label="Leader profit")
    B.plot(g, follower_profit(g), color=C2, ls="--", lw=2, label="Follower profit")
    B.axvline(markup, color="black", ls=":")
    B.scatter(optimum, leader_profit(optimum), marker="*", c=AM, s=125, zorder=4)
    B.set(xlim=(0, 6), ylim=(0, 62), xlabel="Leader markup", ylabel="Profit", title="Leader maximizes the blue curve")
    B.legend(fontsize=8)
    rows = [("현재 마크업 (선도 / 후발)", f"{_f(markup)} / {_f(follower(markup))}"),
            ("현재 이윤 (선도 / 후발)", f"{_f(leader_profit(markup))} / {_f(follower_profit(markup))}"),
            ("균형 마크업 (선도 / 후발)", f"{_f(optimum)} / {_f(follower(optimum))}"),
            ("균형 이윤 (선도 / 후발)", f"{_f(leader_profit(optimum))} / {_f(follower_profit(optimum))}")]
    return _out(fig, rows, "주황 별에서 선도자 이윤이 최대예요. 후발자 이점은 그 선택에서 두 이윤을 비교해 확인하세요.")


# ---------------------------------------------------------------- 진입
def entry(a=100, b=1, c=10, e=40):
    ne = max(0, int(np.floor((a - c) / np.sqrt(b * e) + 1e-12)) - 1)
    n = np.arange(0, max(40, ne) + 1)
    qn = (a - c) / (b * (n + 1))
    Pn = (a + n * c) / (n + 1)
    pin = (a - c) ** 2 / (b * (n + 1) ** 2)
    Q = n * qn
    W = b * Q ** 2 / 2 + n * (pin - e)
    ns = int(n[np.argmax(W)])
    fig, ax = plt.subplots(1, 3, figsize=(11, 4.4))
    for A_ in ax: A_.set_xlim(0, 41)
    ax[0].plot(n[1:], pin[1:], "-o", ms=3, color=C1, label="π(n)")
    ax[0].axhline(e, color=C2, ls="--", label=f"entry cost e={_f(e, 0)}")
    ax[0].axvline(ne + .5, color=GR, ls=":")
    ax[0].set_ylim(0, 1500)
    ax[0].set_xlabel("number of firms n"); ax[0].set_title(f"Free entry: n^e = {ne}")
    ax[0].legend()
    ax[1].plot(n[1:], Pn[1:], "-o", ms=3, color=C1, label="P(n)")
    ax[1].axhline(c, color=GR, ls=":", label="marginal cost")
    ax[1].set_ylim(0, PAX)
    ax[1].set_xlabel("n"); ax[1].set_title("Price falls toward c"); ax[1].legend()
    ax[2].plot(n, W, "-o", ms=3, color=C3)
    ax[2].axvline(ns, color=C3, ls="--", label=f"social optimum n* = {ns}")
    ax[2].axvline(ne, color=C2, ls="--", label=f"free entry = {ne}")
    ax[2].set_ylim(-2000, 8000)
    ax[2].set_xlabel("n"); ax[2].set_title("Welfare = CS + profits − entry cost"); ax[2].legend()
    rows = [("자유진입 균형 기업 수 $n^e$", ne),
            ("사회적 최적 기업 수 $n^*$", ns),
            ("$n^e$에서 기업당 영업이윤 $\\pi(n^e)$", _f(pin[ne]) if ne else "진입 없음"),
            ("$n^e$에서 가격", _f(Pn[ne]) if ne else "거래 없음")]
    note = "진입비용이 커지면 비용을 회수할 수 있는 기업 수가 줄어들어요. 표에서는 진입이 없는 경우도 비교해요."
    if ne > 40: note += " 기업 수가 고정 눈금을 넘으면 그래프 대신 표의 값을 확인하세요."
    return _out(fig, rows, note)


# ------------------------------------------------------------ 행태 모수
def conduct(a=100, b=1, c=20, lam=0.5):
    Q = lambda l: (a - c) / (b * (1 + l))
    P = lambda l: (c + l * a) / (1 + l)
    lerner = lambda l: l * b * Q(l) / P(l) if P(l) > 0 and Q(l) > 0 else np.nan
    q = Q(lam); p = P(lam)
    eta = p / (b * q) if q > 0 else np.nan
    L = lerner(lam)
    fig, ax = plt.subplots(1, 2, figsize=(10.5, 4.2))
    g = np.linspace(0, QAX, 100)
    ax[0].plot(g, a - b * g, color=C1, label="demand P(Q)")
    ax[0].plot(g, a - b * (1 + lam) * g, color=C2, label=f"MR(λ={lam:.2f})")
    ax[0].axhline(c, color=GR, ls=":", label="MC")
    ax[0].plot(q, p, "o", color="k")
    ax[0].set_xlim(0, QAX); ax[0].set_ylim(0, PAX); ax[0].set_xlabel("Q"); ax[0].legend(); ax[0].set_title("Equilibrium p + λP′Q = c")
    ls_ = np.linspace(0, 1, 50)
    ax[1].plot(ls_, [lerner(l) for l in ls_], color=C1)
    ax[1].plot(lam, L, "o", color="k")
    for l, t in ((0, "competition"), (.5, "n=2 Cournot"), (1, "monopoly")):
        if np.isfinite(lerner(l)): ax[1].annotate(t, (l, lerner(l)), fontsize=7)
    ax[1].set_xlim(0, 1); ax[1].set_ylim(0, 1)
    ax[1].set_xlabel("conduct parameter λ"); ax[1].set_ylabel("Lerner index L")
    ax[1].set_title("L = λ/η")
    fmt = lambda x: _f(x, 3) if np.isfinite(x) else "정의되지 않음"
    rows = [("시장 생산량 $Q$", _f(q)), ("가격 $P$", _f(p)),
            ("수요의 가격탄력성 $\\eta$", fmt(eta)), ("러너지수 $L=(P-c)/P$", fmt(L)), ("$\\lambda/\\eta$ (검산)", fmt(lam / eta) if np.isfinite(eta) and eta > 0 else "정의되지 않음")]
    return _out(fig, rows, r"$\lambda=0$ 완전경쟁, $\lambda=1/n$ $n$기업 쿠르노, $\lambda=1$ 독점. 관측된 가격·수량만으로는 $\lambda$와 한계비용 기울기를 구별하기 어렵습니다(식별 문제).")


# ------------------------------------------------------------ 모형 비교
def identification(intercept=100, slope=1):
    coefficients = (1, .5 + .5 * slope)
    q = [(intercept - 10) / (slope + k) for k in coefficients]
    p = [10 + k * quantity for k, quantity in zip(coefficients, q)]
    fig, (A, B) = plt.subplots(1, 2, figsize=(10.5, 4.2))
    g = np.linspace(0, 100, 200)
    A.plot(g, intercept - slope * g, color=GR, label="Demand")
    for i, (color, ls) in enumerate(((C1, "-"), (C2, "--"))):
        A.plot(g, 10 + coefficients[i] * g, color=color, ls=ls, lw=2, label=f"Condition {'AB'[i]}")
        A.scatter(q[i], p[i], color=color, s=(75, 24)[i], zorder=3)
    A.set(xlim=(0, 100), ylim=(0, 140), xlabel="Quantity Q", ylabel="Price P", title="Observed market equilibrium")
    A.legend(fontsize=8)
    B.bar(["A", "B"], coefficients, width=.5, color=[C1, C2])
    for i, k in enumerate(coefficients):
        B.text(i, k + .035, _f(k), ha="center")
    B.set(ylim=(0, 1.8), ylabel="Slope of equilibrium condition", title="Cost and conduct combined")
    rows = [("A: 균형 조건 기울기", _f(coefficients[0], 3)), ("A: 총수량 / 가격", f"{_f(q[0])} / {_f(p[0])}"),
            ("B: 균형 조건 기울기", _f(coefficients[1], 3)), ("B: 총수량 / 가격", f"{_f(q[1])} / {_f(p[1])}")]
    note = "두 모형의 균형점이 겹쳐요. 절편만 옮겨서는 구분되지 않아요." if slope == 1 else "같은 수요곡선을 쓰지만 두 균형 조건의 기울기가 달라져 가격과 수량이 달라져요."
    return _out(fig, rows, note)


# ------------------------------------------------------------ 모형 비교
def compare(a=100, b=1, c=10):
    Qm = (a - c) / (2 * b); Qc = 2 * (a - c) / (3 * b); Qs = 3 * (a - c) / (4 * b); Qp = (a - c) / b
    Qs_ = {"Competition/Bertrand": Qp, "Stackelberg": Qs, "Cournot": Qc, "Monopoly": Qm}
    names = list(Qs_)
    Q = np.array([Qs_[k] for k in names])
    P = a - b * Q
    prof = (P - c) * Q
    cs = b * Q ** 2 / 2
    W = cs + prof
    fig, ax = plt.subplots(1, 3, figsize=(11, 4.2))
    cols = [GR, C3, C1, C2]
    for A, v, t, yl in zip(ax, (P, prof, W), ("Price", "Industry profit", "Total welfare"), (PAX, 8000, 15000)):
        A.set_ylim(0, yl)
        A.bar(range(4), v, color=cols); A.set_xticks(range(4), names, rotation=18, fontsize=8)
        A.set_title(t)
        for i, x in enumerate(v):
            A.text(i, x, _f(x, 1), ha="center", va="bottom", fontsize=8)
    rows = [(n_, f"Q={_f(q)}  P={_f(p)}  이윤={_f(pr)}  후생={_f(w)}")
            for n_, q, p, pr, w in zip(names, Q, P, prof, W)]
    return _out(fig, rows, "생산량: 완전경쟁 > 스타켈베르크 > 쿠르노 > 독점. 가격은 반대 순서입니다 (동질재, 대칭 비용).")


# ------------------------------------------- 그림 6-1: 부분게임완전균형
def spne(a=100, b=1, c=10):
    k = (a - c) / b
    pts = {"M": (k / 4, k / 4), "C": (k / 3, k / 3), "S1": (k / 2, k / 4),
           "S2": (k / 4, k / 2), "W": (k / 2, k / 2)}
    prof = {n: ((a - b * (x + y) - c) * x, (a - b * (x + y) - c) * y) for n, (x, y) in pts.items()}
    L = 110
    g = np.linspace(0, L, 200)
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6), gridspec_kw={"width_ratios": [1.15, 1]})
    A = ax[0]
    r = np.where(g <= k, k / 2 - g / 2, np.nan)
    A.plot(r, g, color=C1, lw=3.5, label="R1 (firm 1)")
    A.plot(g, r, color=C2, lw=3.5, label="R2 (firm 2)")
    for n, (x, y) in pts.items():
        A.plot(x, y, "o", color="k", ms=7)
        A.annotate(n.replace("S1", "$S_1$").replace("S2", "$S_2$"), (x, y), xytext=(6, 6),
                   textcoords="offset points", fontsize=11, weight="bold")
        A.plot([x, x], [0, y], ":", color=GR, lw=1); A.plot([0, x], [y, y], ":", color=GR, lw=1)
    A.set_xlim(0, L); A.set_ylim(0, L)
    A.set_xlabel("q1 (firm 1 output)"); A.set_ylabel("q2 (firm 2 output)")
    A.set_title("Subgame-perfect outcomes"); A.legend(fontsize=8, loc="upper right")
    B = ax[1]
    names = list(pts)
    x = np.arange(len(names)); w = .38
    B.bar(x - w / 2, [prof[n][0] for n in names], w, color=C1, label="firm 1")
    B.bar(x + w / 2, [prof[n][1] for n in names], w, color=C2, label="firm 2")
    B.set_xticks(x, [n.replace("S1", "S1").replace("S2", "S2") for n in names])
    B.set_ylim(0, 4000); B.legend(fontsize=8); B.set_title("Profits at each point")
    desc = {"M": "담합 (각자 독점 생산량의 절반)", "C": "쿠르노–내시 (동시 선택)",
            "S1": "기업 1 선도, 기업 2 추종", "S2": "기업 2 선도, 기업 1 추종",
            "W": "둘 다 선도자로 행동 (스타켈베르크 전쟁)"}
    rows = [(f"{n} · {desc[n]}",
             f"q=({_f(pts[n][0])}, {_f(pts[n][1])})  π=({_f(prof[n][0], 1)}, {_f(prof[n][1], 1)})") for n in names]
    return _out(fig, rows, "S₁은 기업 1이 선도자 수량 (a−c)/2b를 정할 때 기업 2의 반응함수 위의 점, S₂는 그 반대입니다. 둘 다 선도자 수량을 고르면 W에서 가격이 한계비용까지 떨어집니다.".replace("S₁", "$S_1$").replace("S₂", "$S_2$").replace("(a−c)/2b", "$(a-c)/2b$"))


# ------------------------------------ 그림 6-2: 선도자·추종자 불명확
def timing_game(a=100, b=1, c=10, n_traj=16, seed=3):
    u = (a - c) ** 2 / b
    # A[i][j]: 기업 1 보수, i=0 선도/1 추종; j: 기업 2
    A = np.array([[0, u / 8], [u / 16, u / 9]])
    Bm = np.array([[0, u / 16], [u / 8, u / 9]])
    lab = ["Lead", "Follow"]
    ne = []
    for i in range(2):
        for j in range(2):
            if A[i, j] >= A[1 - i, j] and Bm[i, j] >= Bm[i, 1 - j]:
                ne.append((i, j))
    q = (A[1, 1] - A[0, 1]) / (A[0, 0] - A[0, 1] - A[1, 0] + A[1, 1])   # P(기업 2 선도)
    p = (Bm[1, 1] - Bm[1, 0]) / (Bm[0, 0] - Bm[1, 0] - Bm[0, 1] + Bm[1, 1])  # P(기업 1 선도)
    ev1 = q * A[0, 0] + (1 - q) * A[0, 1]
    ev2 = p * Bm[0, 0] + (1 - p) * Bm[1, 0]

    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    M = ax[0]; M.set_xlim(0, 3); M.set_ylim(-.6, 3); M.axis("off"); M.grid(False)
    M.set_title("Payoffs: (firm 1, firm 2)", fontsize=10)
    for j in range(2):
        M.text(1.5 + j, 2.75, f"Firm 2: {lab[j]}", ha="center", weight="bold", color=C2)
    for i in range(2):
        M.text(.45, 1.5 - i, f"Firm 1:\n{lab[i]}", ha="center", va="center", weight="bold", color=C1)
        for j in range(2):
            isne = (i, j) in ne
            M.add_patch(plt.Rectangle((1 + j, 1 - i + .0), 1, 1, fc="#dbeafe" if isne else "#f3f4f6",
                                      ec="k", lw=2 if isne else .8))
            M.text(1.5 + j, 1.5 - i, f"{A[i, j] / u:.4f}\n,\n{Bm[i, j] / u:.4f}".replace("\n,\n", ",  "),
                   ha="center", va="center", fontsize=9)
            M.text(1.5 + j, 1.12 - i, ["0,0", "1/8, 1/16", "1/16, 1/8", "1/9, 1/9"][2 * i + j],
                   ha="center", va="center", fontsize=8, color=GR)
    M.text(1.5, -.3, f"unit = (a−c)²/b = {u:,.0f};  blue = pure Nash equilibrium", ha="center", fontsize=8)

    P = ax[1]
    P.set_xlim(0, 1); P.set_ylim(0, 1)
    P.set_xlabel("x = P(firm 1 leads)"); P.set_ylabel("y = P(firm 2 leads)")
    P.set_title("Replicator dynamics (simulation)")
    rng = np.random.default_rng(int(seed))
    ends = {"LF": 0, "FL": 0, "other": 0}
    for _ in range(int(n_traj)):
        x, y = rng.uniform(.02, .98, 2)
        tx, ty = [x], [y]
        for _ in range(600):
            u1 = (y * A[0, 0] + (1 - y) * A[0, 1] - y * A[1, 0] - (1 - y) * A[1, 1]) / u
            u2 = (x * Bm[0, 0] + (1 - x) * Bm[1, 0] - x * Bm[0, 1] - (1 - x) * Bm[1, 1]) / u
            x = min(max(x + 4 * x * (1 - x) * u1, 0), 1)
            y = min(max(y + 4 * y * (1 - y) * u2, 0), 1)
            tx.append(x); ty.append(y)
        k = "LF" if x > .9 and y < .1 else "FL" if x < .1 and y > .9 else "other"
        ends[k] += 1
        col = C1 if k == "LF" else C2 if k == "FL" else GR
        P.plot(tx, ty, color=col, lw=1, alpha=.7); P.plot(tx[0], ty[0], ".", color=col)
    P.plot([1, 0], [0, 1], "o", color="k", ms=8)
    P.annotate("(Lead, Follow)", (1, 0), xytext=(-70, 8), textcoords="offset points", fontsize=8)
    P.annotate("(Follow, Lead)", (0, 1), xytext=(6, -14), textcoords="offset points", fontsize=8)
    P.plot(p, q, "s", color=C3, ms=8, label=f"mixed NE ({p:.3f}, {q:.3f})")
    P.legend(fontsize=8, loc="center right")

    nm = {(0, 1): "(선도, 추종)", (1, 0): "(추종, 선도)", (0, 0): "(선도, 선도)", (1, 1): "(추종, 추종)"}
    rows = [("순수전략 내시균형", ", ".join(nm[t] for t in ne) or "없음"),
            ("혼합전략 균형: 선도 확률 $(x^*, y^*)$", f"({p:.4f}, {q:.4f})"),
            ("혼합전략 균형의 기대보수 (단위 $(a-c)^2/b$)", f"{ev1 / u:.4f}, {ev2 / u:.4f}"),
            ("순수균형 보수 비교 (선도자 / 추종자)", f"{A[0, 1] / u:.4f} / {Bm[0, 1] / u:.4f}"),
            ("시뮬레이션 결과 (1이 선도 / 2가 선도 / 기타)", f"{ends['LF']} / {ends['FL']} / {ends['other']}")]
    return _out(fig, rows, "누가 선도자가 될지 정해져 있지 않으면 둘 다 선도(0,0)나 둘 다 추종(1/9,1/9)보다 한쪽만 선도하는 두 균형이 나옵니다. 어느 쪽이 될지는 게임만으로 정해지지 않아 조정 문제가 남습니다.")


# ------------------------------------------------ 스타켈베르크: 등이윤곡선
def isoprofit(a=100, b=1, c1=10, c2=10, **_):
    QZ = 120  # 고정 축
    q1c, q2c = cournot_eq(a, b, c1, c2)
    q1s, q2s = _stackelberg_quantities(a, b, c1, c2)
    pi_s = (a - b * (q1s + q2s) - c1) * q1s
    pi_c = (a - b * (q1c + q2c) - c1) * q1c
    pi_m = (a - c1) ** 2 / (4 * b)
    g = np.linspace(0.05, QZ, 800)
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    A = ax[0]
    levels = sorted(set([f * pi_m for f in (.1, .25, .45, .65, .85)] + [pi_c, pi_s]))
    for k in levels:
        y = (a - c1) / b - g - k / (b * g)
        m = y >= 0
        special = abs(k - pi_s) < 1e-9 or abs(k - pi_c) < 1e-9
        col = AM if abs(k - pi_s) < 1e-9 else "k" if abs(k - pi_c) < 1e-9 else PU
        A.plot(g[m], y[m], color=col, lw=2.2 if special else 1, alpha=1 if special else .6)
        if m.any():
            i = int(np.argmax(y)); A.plot(g[i], y[i], ".", color=col, ms=5)
            A.annotate(f"{k:,.0f}", (g[i], y[i]), xytext=(0, 4), textcoords="offset points",
                       fontsize=7, ha="center", color=col)
    A.plot(np.where(g <= (a - c1) / b, (a - c1) / (2 * b) - g / 2, np.nan), g, "--", color=C1, lw=3.5, label="R1 = peaks of iso-profit curves")
    A.plot(g, np.where(g <= (a - c2) / b, (a - c2) / (2 * b) - g / 2, np.nan), color=C2, lw=3.5, label="R2 (follower)")
    A.plot(q1c, q2c, "o", color="k", label="Cournot")
    interior = q1s > 0 and q2s > 0
    A.plot(q1s, q2s, "*", color=AM, ms=14, label="Stackelberg (tangency)" if interior else "Stackelberg (boundary)")
    A.set_xlim(0, QZ); A.set_ylim(0, QZ)
    A.set_xlabel("q1 (leader)"); A.set_ylabel("q2")
    A.set_title("Iso-profit curves of firm 1 (labels = profit)"); A.legend(fontsize=7)
    B = ax[1]
    q1g = np.linspace(0, QZ, 400)
    q2r = np.maximum((a - c2) / (2 * b) - q1g / 2, 0)
    lead = (a - b * (q1g + q2r) - c1) * q1g
    B.plot(q1g, lead, color=C1)
    B.axhline(pi_c, color="k", ls=":", lw=1, label=f"Cournot profit {pi_c:,.0f}")
    B.plot(q1s, pi_s, "*", color=AM, ms=14, label=f"leader's optimum q1 = {q1s:,.1f}")
    B.set_xlim(0, QZ); B.set_ylim(-1000, 4000)
    B.set_xlabel("q1"); B.set_ylabel("π1 along follower's R2")
    B.set_title("Leader's problem: π1(q1, R2(q1))"); B.legend(fontsize=8)
    rows = [("꼭짓점 위치 (반응함수 $R_1$ 위)", "$q_1=\\sqrt{k/b}$"),
            ("스타켈베르크 균형 $(q_1^S,q_2^S)$", f"{_f(q1s)}, {_f(q2s)}"),
            ("균형에서의 선도자 이윤 $\\pi_1^S$", _f(pi_s)),
            ("쿠르노 점의 등이윤 수준 $\\pi_1^C$", _f(pi_c)),
            ("접점에서 $R_2$의 기울기", "$-1/2$" if interior else "경계해: 접점 조건 미적용")]
    note = "양쪽 수량이 양수일 때, 주황 점은 선도자의 가장 유리한 등이윤곡선과 추종자 반응곡선의 접점이에요."
    if not interior: note = "한 기업이 생산량 0을 고르는 경계해예요. 접점 조건 대신 반응곡선의 경계도 비교해 균형을 구해요."
    return _out(fig, rows, note)


# ------------------------------------------- 쿠르노: 두 기업의 등이윤곡선
def isoprofit_cournot(a=100, b=1, c1=10, c2=10, **_):
    QZ = 120
    q1c, q2c = cournot_eq(a, b, c1, c2)
    pi1 = lambda x, y: (a - b * (x + y) - c1) * x
    pi2 = lambda x, y: (a - b * (x + y) - c2) * y
    k1c, k2c = pi1(q1c, q2c), pi2(q1c, q2c)
    cm = min(c1, c2)
    qm = (a - cm) / (2 * b)
    mx, my = ((qm / 2, qm / 2) if c1 == c2 else (qm, 0) if c1 < c2 else (0, qm))
    k1m, k2m = pi1(mx, my), pi2(mx, my)
    g = np.linspace(0.05, QZ, 900)
    c1_curve = lambda k: (g, (a - c1) / b - g - k / (b * g))
    c2_curve = lambda k: ((a - c2) / b - g - k / (b * g), g)
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.8))
    A = ax[0]
    X, Y = np.meshgrid(np.linspace(0, QZ, 400), np.linspace(0, QZ, 400))
    lens = (pi1(X, Y) > k1c) & (pi2(X, Y) > k2c) & (X + Y < a / b)
    A.contourf(X, Y, lens.astype(float), levels=[.5, 1.5], colors=[AM], alpha=.3)
    r = np.where(g <= (a - c1) / b, (a - c1) / (2 * b) - g / 2, np.nan)
    A.plot(r, g, color=C1, lw=3.5)
    yl = QZ * .6
    A.text(max((a - c1) / (2 * b) - yl / 2, 0) + 2, yl, "$R_1$", color=C1, fontsize=12)
    r = np.where(g <= (a - c2) / b, (a - c2) / (2 * b) - g / 2, np.nan)
    A.plot(g, r, color=C2, lw=3.5)
    xl = QZ * .75
    A.text(xl, max((a - c2) / (2 * b) - xl / 2, 0) + 3, "$R_2$", color=C2, fontsize=12)
    for k, lw, ls in ((k1c, 2.4, "-"), (k1m, 1.6, "--")):
        x, y = c1_curve(k); m = y >= 0
        A.plot(x[m], y[m], color=PU, lw=lw, ls=ls)
    for k, lw, ls in ((k2c, 2.4, "-"), (k2m, 1.6, "--")):
        x, y = c2_curve(k); m = x >= 0
        A.plot(x[m], y[m], color=OR, lw=lw, ls=ls)
    A.annotate("", xy=(QZ * .93, 6), xytext=(QZ * .93, 30), arrowprops=dict(arrowstyle="->", color=PU))
    A.text(QZ * .94, 30, "$\\pi_1$ rises", color=PU, fontsize=8)
    A.annotate("", xy=(6, QZ * .93), xytext=(30, QZ * .93), arrowprops=dict(arrowstyle="->", color=OR))
    A.text(30, QZ * .95, "$\\pi_2$ rises", color=OR, fontsize=8)
    A.plot(q1c, q2c, "o", color="k", ms=8); A.annotate("C", (q1c, q2c), xytext=(7, 7), textcoords="offset points", weight="bold")
    A.plot(mx, my, "*", color=AM, ms=14); A.annotate("M", (mx, my), xytext=(-14, -14), textcoords="offset points", weight="bold")
    A.plot((a - c1) / (2 * b), 0, "s", color=PU, ms=5); A.plot(0, (a - c2) / (2 * b), "s", color=OR, ms=5)
    A.set_xlim(0, QZ); A.set_ylim(0, QZ); A.set_xlabel("q1"); A.set_ylabel("q2")
    A.set_title("Cournot: iso-profit curves of both firms\n(thick = through C, dashed = through M)", fontsize=10)
    B = ax[1]
    qg = np.linspace(0, QZ, 400)
    for q2, col in ((0, "#bbf7d0"), (q2c * .5, "#4ade80"), (q2c, PU), (q2c * 1.8, "#052e16")):
        pi = (a - b * (qg + q2) - c1) * qg
        B.plot(qg, pi, color=col, label=f"$q_2$ = {q2:,.0f}")
        qs = max((a - c1) / (2 * b) - q2 / 2, 0)
        B.plot(qs, (a - b * (qs + q2) - c1) * qs, "o", color=col)
    B.set_xlim(0, QZ); B.set_ylim(0, 2500); B.set_xlabel("q1"); B.set_ylabel("$\\pi_1$")
    B.set_title("Why curves peak on $R_1$:\nbest $q_1$ for each $q_2$", fontsize=10); B.legend(fontsize=8)
    in_lens = bool(k1m > k1c and k2m > k2c)
    rows = [("쿠르노 점 $C$의 이윤 $(\\pi_1^C,\\pi_2^C)$", f"{_f(k1c)}, {_f(k2c)}"),
            ("$C$에서 기업 1 곡선의 접선", "수평 (꼭짓점)"),
            ("$C$에서 기업 2 곡선의 접선", "수직 (꼭짓점)"),
            ("담합점 $M$ 이윤", f"{_f(k1m)}, {_f(k2m)}"),
            ("$M$이 렌즈 안에 있는가", "예" if in_lens else "아니오")]
    return _out(fig, rows, "기업 1(진한 초록)의 등이윤곡선은 q2가 작을수록(아래쪽일수록) 이윤이 크고, 기업 2(연두)의 것은 q1이 작을수록(왼쪽일수록) 이윤이 큽니다. 쿠르노 점 C에서 두 굵은 곡선이 직각으로 만나 주황빛 렌즈 영역을 만들고, 이 안의 점(담합점 M 포함)에서는 두 기업 모두 C보다 이윤이 높습니다.")


# ------------------------------------------ 품질이 내생화된 쿠르노 (Sutton)
def sutton(beta=5, e=5, **_):
    g = lambda n: n - 2 / beta * (n - 1) ** 2
    nbar = 1 + (beta + np.sqrt(beta * (beta + 8))) / 4
    n = np.linspace(1, 14, 400)
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    A = ax[0]
    A.plot(n, g(n), color=C1, lw=2.5, label=r"$g(n)=n-\frac{2}{\beta}(n-1)^2$")
    A.axhline(0, color="k", lw=.8)
    A.fill_between(n, 0, g(n), where=(g(n) > 0), color=AM, alpha=.25)
    A.plot(nbar, 0, "o", color=C2, ms=9)
    A.annotate(f"n̄ = {nbar:.2f}", (nbar, 0), xytext=(8, 10), textcoords="offset points", color=C2, weight="bold")
    A.set_xlim(1, 14); A.set_ylim(-4, 4)
    A.set_xlabel("n (number of firms)"); A.set_ylabel("g(n)")
    A.set_title("Sign of g(n) decides survival as the market grows", fontsize=10); A.legend(fontsize=8, loc="lower left")
    B = ax[1]
    R = np.logspace(1, 5, 200)
    nn = np.linspace(1, nbar, 1500)
    pr = g(nn) / nn ** 3
    n_end = np.array([nn[R_ * pr >= e].max() if (R_ * pr >= e).any() else np.nan for R_ in R])
    B.plot(R, np.sqrt(R / e), color=C2, lw=2.5, label="exogenous quality: n = sqrt(R/e)")
    B.plot(R, n_end, color=C1, lw=2.5, label="endogenous quality")
    B.axhline(nbar, color=C1, ls=":", lw=1)
    B.text(12, nbar + .6, f"upper bound n̄ = {nbar:.2f}", color=C1, fontsize=8)
    B.set_xscale("log"); B.set_xlim(10, 1e5); B.set_ylim(0, 30)
    B.set_xlabel("market size R = Mσy (log scale)"); B.set_ylabel("equilibrium number of firms")
    B.set_title("Free entry: no bound vs. natural oligopoly", fontsize=10); B.legend(fontsize=8, loc="upper left")
    nf = int(np.ceil(nbar - 1e-12)) - 1
    share = 2 / beta * (nf - 1) ** 2 / nf ** 3
    tab = " / ".join(f"β={b_}: {1 + (b_ + np.sqrt(b_ * (b_ + 8))) / 4:.2f}" for b_ in (2, 5, 10, 20))
    rows = [("상한 $\\bar n=1+\\tfrac14\\bigl(\\beta+\\sqrt{\\beta(\\beta+8)}\\bigr)$", _f(nbar)),
            (f"$g({nf})$, $g({nf + 1})$", f"{_f(g(nf))}, {_f(g(nf + 1))}"),
            ("시장이 아무리 커져도 살아남는 기업 수 (최대)", f"{nf}개"),
            (f"$n={nf}$에서 품질지출 / 시장규모 $C(s^*)/R$", f"{share:.1%}"),
            ("β별 상한 $\\bar n$", tab)]
    return _out(fig, rows, "왼쪽: g(n)이 0보다 큰 구간(주황)에서만 시장이 아무리 커져도 순이윤이 양(+)입니다. 오른쪽: 품질이 외생적이면 시장이 커질수록 기업 수가 √R에 비례해 한없이 늘지만, 내생적이면 n̄ 아래에서 멈춥니다(자연과점).")


# ------------------------------------- 크렙스-쉐인크만: 용량 → 가격경쟁
def kreps(a=12, b=1, c=3, **_):
    r = lambda k: np.where(k <= a / b, (a - b * k) / (2 * b), np.nan)
    ks = (a - c) / (3 * b)
    p = a - 2 * b * ks
    K = 20
    g = np.linspace(0, K, 300)
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    A = ax[0]
    kc = np.linspace(0, K, 300)
    A.fill([0, a / (2 * b), (a / (3 * b)), 0], [0, 0, a / (3 * b), a / (2 * b)], color=C3, alpha=.12)
    A.plot(r(kc), kc, "--", color="k", lw=1.2, label="k1 = r(k2)  (zero-cost best response)")
    A.plot(kc, r(kc), "--", color="gray", lw=1.2, label="k2 = r(k1)")
    kk = np.where(kc <= (a - c) / b, (a - c) / (2 * b) - kc / 2, np.nan)
    A.plot(kk, kc, color=C1, lw=3.5, label="capacity best response k1*(k2)")
    A.plot(kc, kk, color=C2, lw=3.5, label="k2*(k1)")
    A.plot(ks, ks, "o", color="k", ms=9)
    A.annotate(f"(k*, k*) = ({ks:.2f}, {ks:.2f})", (ks, ks), xytext=(10, 10), textcoords="offset points", weight="bold")
    A.text(.4, .4, "Region I", color=C3, fontsize=9)
    A.set_xlim(0, K); A.set_ylim(0, K); A.set_xlabel("k1"); A.set_ylabel("k2")
    A.set_title("Capacity choice = Cournot reaction functions", fontsize=10); A.legend(fontsize=7, loc="upper right")
    B = ax[1]
    pg = np.linspace(0, a, 200)
    D = lambda x: np.maximum((a - x) / b, 0)
    B.plot(D(pg), pg, color="k", lw=2.2, label="market demand D(p)")
    B.plot(np.maximum(D(pg) - ks, 0), pg, "--", color=GR, lw=2, label="residual demand of firm 2 (shifted by k1)")
    B.axhline(p, color=AM, lw=1.5)
    B.plot(2 * ks, p, "o", color=AM, ms=9)
    B.annotate(f"p** = {p:.2f}", (2 * ks, p), xytext=(10, 6), textcoords="offset points", color=AM, weight="bold")
    B.axhline(c, color=C2, ls=":", lw=1.2)
    B.text(.3, c + .3, f"Bertrand price = c = {c:g}", color=C2, fontsize=8)
    B.axvline(ks, color=GR, ls=":", lw=1); B.text(ks + .1, .3, "k1", color=GR)
    B.set_xlim(0, K); B.set_ylim(0, 22); B.set_xlabel("q"); B.set_ylabel("p")
    B.set_title("Stage 2: price that clears the capacities", fontsize=10); B.legend(fontsize=7, loc="upper right")
    pi = (p - c) * ks
    ok = r(ks) >= ks
    rows = [("1단계 균형 용량 $k_1^*=k_2^*=\\dfrac{a-c}{3b}$", _f(ks)),
            ("2단계 균형 가격 $p^*=\\dfrac{a+2c}{3}$", _f(p)),
            ("각사 이윤 $\\dfrac{(a-c)^2}{9b}$", _f(pi)),
            ("비용 0 반응함수 $r(k^*)$", _f(float(r(ks)))),
            ("경우 I 조건 $r(k^*)\\ge k^*$", "성립" if ok else "불성립"),
            ("비교: 사전 용량 없는 베르트랑", f"$p^*=c={c:g}$, 이윤 0")]
    return _out(fig, rows, "사전에 용량을 정하면 가격으로 경쟁해도 쿠르노 결과가 나옵니다. 왼쪽의 파랑·빨강 곡선이 쿠르노 반응함수와 같고, 교점이 균형 용량입니다. 오른쪽에서 용량이 시장수요를 정확히 채우는 가격 p**가 2단계 균형입니다.")


# ------------------------------------ 포스트케인지언: 원가계산과 마크업
def pk(setup_a=10, setup_b=40, dc=50, r=20, trr=10, vca=1.0, **_):
    UA, UB, S = 9000, 1000, 100000
    trad = S / (UA + UB)
    abc_a = S * setup_a / (setup_a + setup_b) / UA
    abc_b = S * setup_b / (setup_a + setup_b) / UB
    mk = 1 + r / 100
    labels = ["Product A\n(9,000 units)", "Product B\n(1,000 units)"]
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    x = np.arange(2); w = .38
    A = ax[0]
    A.bar(x - w / 2, [trad, trad], w, color=GR, label="traditional (by volume)")
    A.bar(x + w / 2, [abc_a, abc_b], w, color=AM, label="ABC (by setups)")
    for i, v in enumerate([trad, trad]): A.text(i - w / 2, v + 1.5, f"{v:.1f}", ha="center", fontsize=8)
    for i, v in enumerate([abc_a, abc_b]): A.text(i + w / 2, v + 1.5, f"{v:.1f}", ha="center", fontsize=8)
    A.set_xticks(x, labels); A.set_ylim(0, 110); A.set_ylabel("overhead per unit (KRW)")
    A.set_title("Overhead allocated per unit", fontsize=10); A.legend(fontsize=8)
    B = ax[1]
    pt = (dc + trad) * mk
    pa, pb = (dc + abc_a) * mk, (dc + abc_b) * mk
    B.bar(x - w / 2, [pt, pt], w, color=GR, label="price with traditional cost")
    B.bar(x + w / 2, [pa, pb], w, color=AM, label="price with ABC cost")
    for i, v in enumerate([pt, pt]): B.text(i - w / 2, v + 4, f"{v:.0f}", ha="center", fontsize=8)
    for i, v in enumerate([pa, pb]): B.text(i + w / 2, v + 4, f"{v:.0f}", ha="center", fontsize=8)
    B.set_xticks(x, labels); B.set_ylim(0, 330); B.set_ylabel("price per unit (KRW)")
    B.set_title(r"$P=[ADC_b+overhead]\,(1+r)$", fontsize=10); B.legend(fontsize=8, loc="upper left")
    B_tot = UA + UB
    atc = dc + S / B_tot
    ptr = atc + (trr / 100) * vca * 1e6 / B_tot
    difference = "같음" if np.isclose(pt, pb) else f"{_f(abs(pt - pb), 0)}원 {'낮음' if pt < pb else '높음'}"
    rows = [("전통적 배부 (A / B 총액)", f"{_f(trad * UA, 0)}원 / {_f(trad * UB, 0)}원"),
            ("ABC 배부 (A / B 총액)", f"{_f(abc_a * UA, 0)}원 / {_f(abc_b * UB, 0)}원"),
            ("단위당 간접비: 전통 → ABC", f"A {_f(trad)} → {_f(abc_a)}원, B {_f(trad)} → {_f(abc_b)}원"),
            ("B의 전통 배부 가격은 ABC에 비해", difference),
            ("목표수익률 가격 $P=ATC_b+\\dfrac{TRR\\times VCA}{B}$", f"{_f(ptr)}원 (ATC_b = {_f(atc)}원)")]
    return _out(fig, rows, "생산량 비중과 준비 횟수 비중이 같으면 두 배부 결과가 같아요. 준비 횟수 비중이 생산량 비중보다 큰 제품은 전통 배부에서 ABC보다 간접비가 적게 잡혀요. 직접원가와 마크업은 학습용 값이에요.")


# ------------------------------------------------------------- 연습문제
def exercises(e=100, **_):
    a, b, c1, c2 = 100, 2, 10, 20
    q1c, q2c = (a - 2 * c1 + c2) / (3 * b), (a - 2 * c2 + c1) / (3 * b)
    q1s = (a - 2 * c1 + c2) / (2 * b); q2s = (a - c2) / (2 * b) - q1s / 2
    q2t = (a - 2 * c2 + c1) / (2 * b); q1t = (a - c1) / (2 * b) - q2t / 2
    P = lambda q1, q2: a - b * (q1 + q2)
    sc = {"Cournot": (q1c, q2c), "Firm 1 leads": (q1s, q2s), "Firm 2 leads": (q1t, q2t)}
    fig, ax = plt.subplots(1, 2, figsize=(11, 4.6))
    A = ax[0]
    xs = np.arange(3); w = .27
    A.bar(xs - w, [v[0] for v in sc.values()], w, color=C1, label="q1")
    A.bar(xs, [v[1] for v in sc.values()], w, color=C2, label="q2")
    A.bar(xs + w, [P(*v) for v in sc.values()], w, color=GR, label="price P")
    for i, v in enumerate(sc.values()):
        for dx, val in ((-w, v[0]), (0, v[1]), (w, P(*v))):
            A.text(i + dx, val + .6, f"{val:.1f}", ha="center", fontsize=7)
    A.set_xticks(xs, list(sc)); A.set_ylim(0, 55); A.legend(fontsize=8)
    A.set_title("Problem 1: P=100-2Q, c1=10, c2=20", fontsize=10)
    B = ax[1]
    a7, b7, c7 = 100, 1, 10
    n = np.arange(0, 22)
    q = (a7 - c7) / (b7 * (n + 1)); Q = n * q
    pi = (a7 - c7) ** 2 / (b7 * (n + 1) ** 2)
    W = b7 * Q ** 2 / 2 + n * (pi - e)
    B.plot(n, W, "-o", color=C1, lw=2.5, label="social welfare W(n)")
    ne = (a7 - c7) / np.sqrt(b7 * e) - 1
    nstar = ((a7 - c7) ** 2 / (b7 * e)) ** (1 / 3) - 1
    nint = int(n[np.argmax(W)])
    B.axvline(ne, color=C2, ls="--", label=f"free entry n^e = {ne:.2f}")
    B.axvline(nstar, color=AM, ls="--", label=f"social n* = {nstar:.2f}")
    B.plot(nint, W[nint], "*", color=AM, ms=15)
    B.set_xlim(0, 21); B.set_ylim(-2700, 5000); B.set_xlabel("n"); B.set_ylabel("W")
    B.set_title("Problem 7: P=100-Q, c=10, free entry vs. social optimum", fontsize=10); B.legend(fontsize=8)
    p2 = (50 + 5 * 2) / (2 * 2 - 1); q2 = 50 - 2 * p2 + p2
    rows = [("1(a) 쿠르노: $q_1,q_2,P$", f"{_f(q1c)}, {_f(q2c)}, {_f(P(q1c, q2c))}"),
            ("1(b) 기업 1 선도: $q_1,q_2,P$", f"{_f(q1s)}, {_f(q2s)}, {_f(P(q1s, q2s))}"),
            ("1(c) 기업 2 선도: $q_1,q_2,P$", f"{_f(q1t)}, {_f(q2t)}, {_f(P(q1t, q2t))}"),
            ("2 베르트랑 차별화: $p^*$, 이윤", f"{_f(p2)}, {_f((p2 - 5) * q2)}"),
            ("3 러너지수", "$L=\\dfrac{1}{n\\eta}=\\dfrac{HHI}{\\eta}$"),
            ("7 자유진입 기업 수 $n^e$ (연속 / 정수)", f"{_f(ne)} / {int(np.floor(ne + 1e-12))}"),
            ("7 사회적 최적 $n^*$ (연속) / 정수", f"{_f(nstar)} / {nint}")]
    return _out(fig, rows, "왼쪽은 1번의 비교, 오른쪽은 7번의 후생 곡선이에요. 점선은 연속값, 별표는 정수 중 후생이 가장 큰 기업 수예요. 7번 원문은 진입비용 100이에요.")
