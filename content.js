const ORDER = ["overview","cournot","bertrand","stackelberg","spne","timing","differentiated","entry","sutton","conduct","compare","kreps","pk","exercises","summary"];

const NEW_MODELS = [
{ id:"overview", name:"개요", static:true, title:"제1장 과점시장과 기업행동",
  theory:`<p>현실의 많은 시장은 완전경쟁도 독점도 아닌 <b>과점</b>(oligopoly)이다. 소수 기업이 경쟁하는 시장에서 기업들이 어떻게 전략적으로 행동하는지를 분석한다.</p>
  <h3>과점(寡占)의 정의</h3>
  <p>소수의 기업이 시장을 지배하는 시장구조. 각 기업의 결정이 경쟁사의 이익에 직접적인 영향을 미친다.</p>
  <ul><li><b>전략적 상호의존성</b>(strategic interdependence): 과점시장의 핵심 특징</li>
  <li>기업은 상대방의 반응을 예상하면서 전략적으로 행동한다.</li></ul>
  <h3>전략변수에 따른 분류</h3>
  <table class="tx"><tr><th>전략변수</th><th>동시결정</th><th>순차결정</th></tr>
  <tr><td>생산량</td><td>쿠르노 경쟁</td><td>스타켈베르크 모형</td></tr>
  <tr><td>가격</td><td>베르트랑 경쟁</td><td>순차적 가격경쟁</td></tr></table>
  <h3>국내외 대표적 과점시장</h3>
  <ul><li><b>반도체</b>: 삼성전자·SK하이닉스·마이크론</li><li><b>항공</b>: 대한항공·아시아나</li>
  <li><b>이동통신</b>: SK텔레콤·KT·LG유플러스</li><li><b>자동차</b>: 현대기아·GM·도요타</li></ul>
  <p class="key">분석의 핵심 질문: 소수 기업이 경쟁하는 시장에서 균형 가격과 산출량은 어떻게 결정되는가?</p>
  <h3>이 장의 구성 (위 탭)</h3>
  <ol><li><b>쿠르노 모형</b>: 생산량을 동시에 결정</li><li><b>베르트랑 모형</b>: 가격을 전략변수로 삼는 경쟁과 비교</li>
  <li><b>스타켈베르크 모형</b>: 선도자–추종자 구조의 순차적 경쟁</li><li><b>제품 차별화와 가격경쟁</b>: 현실 시장에 더 가까운 분석틀</li>
  <li><b>진입과 시장구조</b>: 기업 수의 내생적 결정, 매몰비용과 집중도</li><li><b>모형 비교 및 응용</b>: 전략적 대체재·보완재, 시장지배력의 추정</li>
  <li><b>포스트케인지언 확장 가격결정 분류체계</b>: 실제 기업의 원가·가격결정 관행</li></ol>
  <p>그 밖에 부록(크렙스-쉐인크만 정리), 연습문제, 요약·참고문헌 탭이 있다. 각 탭의 슬라이더는 파이썬 함수의 입력이고, 그래프의 축은 고정되어 곡선만 움직인다.</p>`,
  params:[] },

{ id:"sutton", fn:"sutton", name:"품질 내생화", title:"품질이 내생화된 쿠르노 모형 (Sutton, 1991)",
  theory:`<p><b>핵심 아이디어</b>: 품질 투자 같은 매몰비용 <i>자체가</i> 시장 규모에 따라 커진다.</p>
  <p><b>3단계 게임</b> (역진귀납법으로 3단계부터): ① 진입 비용 $e$를 내고 진입 여부 결정 ② 품질 $s_i$ 결정(고정비용 $C(s_i)$, 매몰비용) ③ 생산량 $q_i$ 결정(쿠르노)</p>
  <p>소비자 $M$명, 콥-더글러스 효용 $u(q_0,q)=q_0^{1-\\sigma}(sq)^{\\sigma}$. $sq$는 <b>품질 조정 소비량</b>이다. 소득 $y$의 비율 $\\sigma$를 가격과 무관하게 이 산업에 지출하므로</p>
  $$\\boxed{R=M\\sigma y}\\quad(\\text{산업 총지출}=\\text{총수입, 고정})$$
  <p class="key">기업들은 크기가 정해진 파이 $R$을 나누어 갖는다. 시장이 커지면 파이가 비례해 커진다. 한계비용 $c$는 품질과 무관하다.</p>
  <p>품질이 외생적이고 같으면 $n^e=\\sqrt{M\\sigma y/(e+C(s))}\\propto\\sqrt M$으로 한없이 늘지만, 기업이 품질을 고르면 $C(s^*)\\propto R$이어서 기업 수에 상한 $\\bar n$이 생긴다.</p>
  <table class="tx"><tr><th></th><th>외생적 품질</th><th>내생적 품질</th></tr>
  <tr><td>매몰비용</td><td>$e+C(s)$: 시장 규모와 무관</td><td>$e+C(s^*)$: $C(s^*)$가 $R$에 비례</td></tr>
  <tr><td>기업당 영업이윤</td><td>$R/n^2$</td><td>$R/n^2$</td></tr>
  <tr><td>$M\\to\\infty$일 때 기업 수</td><td>무한히 증가($\\propto\\sqrt M$)</td><td>상한 $\\bar n$ 이하</td></tr>
  <tr><td>집중도</td><td>0에 접근</td><td>양(+)의 하한</td></tr></table>
  <p class="key">시장이 커질 때 이윤뿐 아니라 매몰비용도 함께 커지는가? 품질·광고·연구개발처럼 기업이 선택하는 매몰비용은 시장이 커질수록 경쟁적으로 늘어나 늘어난 이윤을 소진시킨다.</p>`,
  params:[["beta","품질비용 모수 $\\beta$",1.5,20,.1,5],["e","진입비용 $e$ (오른쪽 그래프)",1,50,1,5]] },

{ id:"kreps", fn:"kreps", name:"크렙스-쉐인크만", title:"부록: 용량 투자 후 가격경쟁 (크렙스-쉐인크만 정리)",
  theory:`<p class="key"><b>정리</b> (Kreps and Scheinkman, 1983): 두 기업이 1단계에서 생산용량을 동시에 결정하고 2단계에서 가격으로 경쟁하면, 균형은 쿠르노 균형과 같다.</p>
  <p>베르트랑의 결론($p^*=c$)은 (1) 가격 경쟁과 (2) 수요가 결정된 <i>후에</i> 모두 충족하도록 생산한다는 가정에 의존한다. (2)를 바꾸면 쿠르노가 된다.</p>
  <h3>모형 설정</h3>
  <ul><li>역수요 $P(Q)=a-bQ$, 수요 $D(p)=(a-p)/b$</li>
  <li>1단계: 동시에 용량 $k_1,k_2$ 선택, 용량 1단위 설치비용 $c$ ($0<c<a$)</li>
  <li>2단계: 용량을 관찰한 뒤 동시에 $p_1,p_2$ 결정, 용량 범위 안의 생산비용은 0</li>
  <li>해: 하위게임 완전균형. 역진귀납법으로 2단계부터.</li></ul>
  <p>$p_1<p_2$이면 기업 1은 $\\min\\{k_1,D(p_1)\\}$, 기업 2는 $\\min\\{k_2,\\max(0,D(p_2)-k_1)\\}$를 판다. 지불용의가 가장 높은 소비자가 먼저 낮은 가격에 산다고 가정한다(줄서기, 2차 시장). 기업 1에 초과수요가 있을 때 기업 2의 <b>잔여수요</b>는 시장수요를 $k_1$만큼 왼쪽으로 옮긴 것이다.</p>
  $$\\widehat D_2(p_2)=\\begin{cases}D(p_2)-k_1,&D(p_2)\\ge k_1\\\\0,&\\text{그 외}\\end{cases}$$
  <p class="key">교훈: 결과는 전략변수뿐 아니라 결정의 시점·정보 구조(game form)와 배급 규칙에 좌우된다. 설비 투자 후 가격경쟁을 하는 산업(철강, 시멘트, 반도체, 항공)에서는 쿠르노가 적절한 근사다.</p>`,
  params:[["a","수요 절편 $a$",6,20,1,12],["b","수요 기울기 $b$",1,2,.1,1],["c","용량 1단위 비용 $c$",.5,5,.5,3]] },

{ id:"pk", fn:"pk", name:"PK 가격결정", title:"포스트케인지언(PK) 확장 가격결정 분류체계",
  theory:`<h3>1. 배경: 관리가격</h3>
  <p>주류 경제학의 한계비용 가격결정과 달리, PK 이론은 <i>실제 기업의 원가·가격결정 관행</i>에 기반한다. 가격 담당자는 이윤 마크업을 <b>예산 평균원가</b>에 적용해 <i>사전적으로</i> 가격을 정하고 공표한다. 가격은 생산·교환 이전에 설정되며 수요 변동보다 원가 구조에 주로 의존한다.</p>
  <ul><li>Hall and Hitch(1939)가 점화한 신고전파 가격이론 논쟁, Tellis(1986)의 통합 분류체계</li>
  <li>Lee(1998): 1990년대 초까지 100여 편의 실증 연구로 PK 가격이론의 경험적 기초 구축</li>
  <li>한계: 서비스업·수출산업 미반영, 1980년대 후반의 ABC 미포함 → 이를 보완한 확장 분류체계(구균철, 2012)</li></ul>
  <h3>핵심 명제</h3>
  <ol><li>기업은 <b>예산 산출량</b> 기준 평균원가에 마크업을 더해 가격을 사전적으로 결정한다.</li>
  <li>가격은 수요 변동에 즉각 반응하지 않고 적어도 한 가격설정 기간 동안 안정적이다 → <b>내재적 가격안정성</b></li>
  <li>원가 구조와 마크업의 변화가 작을수록 안정성이 강화된다 → <b>외재적 가격안정성</b></li>
  <li>기업은 시장을 <i>수용</i>하지 않고 시장에 관리가격을 <i>부과</i>한다.</li></ol>
  <table class="tx"><tr><td>주류(한계비용 가격결정)</td><td>$MR=MC$, 가격은 수요·비용 변화에 즉각 조정</td></tr>
  <tr><td>PK(관리가격)</td><td>예산원가 $\\times(1+$마크업$)$, 가격은 한 기간 동안 고정</td></tr></table>
  <h3>2. 두 가지 분류체계</h3>
  <p>가격결정 절차는 서로 다른 두 <b>차원</b>으로 분류된다. 기존 연구(Lee 1998; Lavoie 2001)는 이를 같은 차원에 섞었다.</p>
  <ul><li><b>원가지향</b>: 원가계산 방식 기준. 직접원가 → 총원가 → ABC 원가</li>
  <li><b>마크업지향</b>: 이윤 마크업 결정 방식 기준. 전통적 원가가산(TCP) → 정제된 원가가산(RCP)</li></ul>
  <p>실제 기업에서 둘은 배타적이지 않고 결합해 쓰인다. 절차가 정교해진다고 가격 변동이 더 잦거나 신축적이 되는 것은 아니다.</p>
  <h3>3. 1980년대 이후 원가계산의 발전</h3>
  <p><b>전통적 원가계산의 한계</b>: 간접비를 생산량·직접노동시간 같은 조업도 기준으로 배부한다. 자동화·제품 다양화로 직접노동 비중이 줄고 간접비 비중이 커지면 제품 원가가 심하게 왜곡된다(Johnson and Kaplan, 1987).</p>
  <p><b>활동기준원가계산(ABC; Cooper and Kaplan, 1988)</b>: "제품이 활동을 소비하고, 활동이 자원을 소비한다." ① 간접 자원을 소비하는 활동(생산준비, 구매 주문, 품질 검사) 식별 ② 활동별 원가집합(cost pool) 구성 ③ 원가동인(준비 횟수, 주문 건수, 검사 시간) 결정 ④ 각 제품의 원가동인 소비량에 비례해 배부</p>
  <p><b>시간동인 ABC(TDABC; Kaplan and Anderson, 2004)</b>: 활동·원가동인 조사 비용이 큰 ABC의 한계를 줄이기 위해 ① 자원 공급의 단위시간당 원가 ② 각 활동에 소요되는 시간, 두 가지만 추정한다. 활동이 복잡한 서비스업에도 적용하기 쉽다.</p>
  <h3>4. 원가지향 가격결정 (원가 기준은 항상 <i>예산 산출량</i>)</h3>
  $$\\text{직접원가: }P=[ADC_b][1+k]$$
  $$\\text{총원가: }P=[ADC_b][1+g][1+r]\\ \\text{ 또는 }\\ P=[ATC_b][1+r]$$
  $$\\text{ABC 원가: }P=[ADC_b]\\Bigl[1+\\sum_{i=1}^{n}x_i\\Bigr][1+r]$$
  <h3>5. 마크업지향 가격결정 (원가 기준은 일반적으로 $ATC_b$)</h3>
  <ul><li><b>공정수익률</b>(Fair-rate of Return): 마크업이 <b>업계 관행</b>으로 사전에 정해진다. 제품 차별화가 낮은 시장에서 일반적이다.</li>
  <li><b>목표수익률</b>(Target-rate of Return): 마크업이 <b>조직 내부 목표</b>로 정해진다. 자본자산가치(VCA)에 대한 목표수익률(TRR)에서 이윤을 역산한다.</li></ul>
  $$\\text{목표 이윤}=TRR\\times VCA=t\\times ATC_b\\times B\\;\\Rightarrow\\;P=[ATC_b][1+t]=[ATC_b]\\Bigl[1+\\frac{TRR\\times VCA}{B\\times ATC_b}\\Bigr]$$
  <ul><li><b>정제된 원가가산(RCP)</b>: 관행·내부 조건에 더해 <b>시장 정보</b>(제품 특성, 경쟁사 전략, 소비자 계층)를 반영해 마크업을 조정한다. 실증 연구에서는 흔히 "시장기반 가격결정"이라 부르지만 원가를 출발점으로 삼는 원가가산의 변형이다.
    <ul><li><b>제품기반</b>: 제품 특성·수명주기 반영</li><li><b>경쟁자지향</b>: 진입장벽, 국내외 경쟁자 동향, 기술 차별화, 가격 선도-추종 관계 고려</li><li><b>계층유도</b>: 목표 소비자 계층에 따라 마크업 차등</li></ul></li></ul>
  <table class="tx"><tr><th>분류 체계</th><th>가격결정 절차</th><th>현장 전략 사례</th></tr>
  <tr><td rowspan="3">원가지향</td><td>직접원가</td><td>완전원가 가격결정</td></tr><tr><td>총원가</td><td>완전원가 가격결정</td></tr><tr><td>ABC 원가</td><td>완전원가 가격결정</td></tr>
  <tr><td rowspan="5">마크업지향</td><td>공정수익률</td><td>원가가산, 공정수익 가격결정</td></tr><tr><td>목표수익률</td><td>목표수익, 손익분기 가격결정</td></tr>
  <tr><td>제품기반 마크업</td><td>스키밍, 프리미엄, 침투, 번들 가격결정</td></tr><tr><td>경쟁자지향 마크업</td><td>선도, 동등, 저가, 기회주의 가격결정</td></tr>
  <tr><td>계층유도 마크업</td><td>지각가치, 준거, 이미지, 2차시장 할인</td></tr></table>
  <h3>6. 진화 경로</h3>
  <table class="tx"><tr><th></th><th>TCP</th><th>RCP</th></tr><tr><td>ABC 원가</td><td>c</td><td>f</td></tr><tr><td>총원가</td><td>b</td><td>e</td></tr><tr><td>직접원가</td><td>a</td><td>d</td></tr></table>
  <p>가장 단순한 것은 a(직접원가×TCP), 가장 정교한 것은 f(ABC 원가×RCP)이다. 수평(원가가산 고도화) 또는 수직(원가계산 고도화)으로만 이동한다고 가정하면 a→f 경로는 <b>a-b-c-f, a-b-e-f, a-d-e-f</b> 세 가지다. 경로는 산업·국가·문화·사회경제적 환경에 따라 다르다. ABC가 먼저 발전한 제조업은 a-b-c-f 가능성이 높고, 서비스업은 원가 구조 특수성 때문에 다른 경로를 택할 수 있다.</p>
  <table class="tx"><tr><th>업종</th><th>국가</th><th>TCP 비중</th></tr>
  <tr><td>건설업 (C1)</td><td>미국, 남아프리카</td><td>50%, 50%</td></tr><tr><td>제조업 (C2, C4)</td><td>미국</td><td>76%, 56%</td></tr><tr><td>서비스업 (C10, C12)</td><td>미국, 영국</td><td>63%, 82%</td></tr></table>
  <p>RCP 비중이 늘어나는 분야: 입찰형 사업(C13, 미국 86%), 수출 지향 기업(C17, 미국 68%), 일부 복합 업종. 치열한 가격경쟁이 예상되는 입찰·수출 부문에서도 원가가 출발점이므로, TCP와 RCP의 차이는 원가 고려 여부가 아니라 <i>마크업 결정에 어떤 정보를 우선하느냐</i>에 있다.</p>
  <h3>7. 가격안정성과 경기순환</h3>
  <ul><li><b>내재적</b>: 가격이 예산편성과 연계된 관리절차로 결정되어 적어도 한 가격설정 기간 동안 불변</li>
  <li><b>외재적</b>: 연속된 기간에 걸친 지속성. 원가 기반의 변동성과 마크업의 충격 흡수 능력에 의존</li>
  <li><b>장기</b>: 산업 수명주기의 이질성. 성숙 산업에서는 가격 선도 기업이 묵시적 담합으로 마크업을 안정화(Klepper, 1996)</li>
  <li><b>단기</b>: 경기확장기 신규 진입 위협 → 마크업 하락 가능</li>
  <li>원가의 경기순환적 변동은 임금·투입재 가격보다 <b>노동생산성 변동</b>이 주로 설명. 불완전 비용 전가(incomplete cost pass-through)가 가격 비순환성을 강화한다.</li></ul>
  <p>아래 슬라이더 실습은 ABC 배부 예시(제품 A 9,000단위, 제품 B 1,000단위, 간접비=생산준비 비용 100,000원)입니다. 직접원가·마크업·자본가치는 설명용 예시 값입니다.</p>`,
  params:[["setup_a","제품 A 생산준비 횟수",1,50,1,10],["setup_b","제품 B 생산준비 횟수",1,100,1,40],["dc","단위당 직접원가 (예시)",10,100,5,50],["r","마크업 $r$ (%)",0,50,1,20],["trr","목표수익률 $TRR$ (%)",1,30,1,10],["vca","자본자산가치 $VCA$ (백만 원)",0,5,.1,1]] },

{ id:"exercises", fn:"exercises", name:"연습문제", title:"연습문제",
  theory:`<ol>
  <li>두 기업이 동질재를 생산하고 역수요가 $P=100-2Q$, 한계비용이 $c_1=10$, $c_2=20$이다. (a) 비대칭 쿠르노-내시 균형의 각 기업 생산량과 균형 가격 (b) 비용이 낮은 기업 1이 스타켈베르크 선도자가 되면 균형은? (c) 비용이 높은 기업 2가 선도자가 되면?</li>
  <li>차별화 제품 베르트랑 모형에서 $D_1=50-2p_1+p_2$, $D_2=50-2p_2+p_1$, 한계비용 $c=5$이다. 베르트랑-내시 균형 가격과 이윤을 구하라.</li>
  <li>$n$개 기업이 동질재 시장에서 쿠르노 경쟁을 할 때 러너지수 $L=(P-c)/P$를 구하고, 허핀달-허쉬만 지수(HHI)와의 관계를 도출하라.</li>
  <li>순차적 수량경쟁에서는 선도자 이점이, 순차적 가격경쟁에서는 후발자 이점이 나타나는 이유는? 전략적 보완재·대체재 개념으로 설명하라.</li>
  <li>기업이 고정된 설치비용만 부담하고 진입한다면 균형 기업 수는 어떻게 결정되는가? 진입을 장려하거나 억제하는 규제가 바람직할 수 있는지 논하라.</li>
  <li>내생적 매몰비용과 외생적 매몰비용의 차이와 각각의 시장구조 함의는?</li>
  <li>역수요 $P=100-Q$, $c=10$, 진입 비용 $e=100$인 쿠르노 시장에서 자유진입 기업 수 $n^e$와 사회적 최적 기업 수 $n^*$를 구하라(연속변수로 풀고 정수로 판단).</li></ol>
  <p>1·2·3·7번은 아래 "풀이 단계별로 보기"와 그래프·결과표에 숫자 풀이가 있습니다. 4~6번은 해당 탭의 설명을 참고하세요.</p>`,
  params:[["e","7번 진입비용 $e$",20,300,5,100]] },

{ id:"summary", name:"요약·참고문헌", static:true, title:"요약과 참고문헌",
  theory:`<h3>요약</h3>
  <ul><li><b>쿠르노</b>: 생산량 동시 결정, 반응함수의 교점이 균형. $q^*=\\tfrac{a-c}{3b},\\ P^*=\\tfrac{a+2c}{3},\\ \\pi^*=\\tfrac{(a-c)^2}{9b}$. 균형 가격은 완전경쟁보다 높고 독점보다 낮으며 기업 수가 늘수록 완전경쟁에 수렴. 생산량은 전략적 대체재. 담합은 이탈이 우월전략인 죄수의 딜레마로 붕괴.</li>
  <li><b>베르트랑</b>: 동질재이면 두 기업만으로 $p^*=c$(베르트랑 역설). 생산용량 제약, 제품 차별화, 반복게임 등으로 해소.</li>
  <li><b>스타켈베르크</b>: 선도자가 생산량을 약속하면 선도자 이점. $q_1^S=\\tfrac{a-c}{2b},\\ q_2^S=\\tfrac{a-c}{4b},\\ P^S=\\tfrac{a+3c}{4}$. 총생산량은 쿠르노보다 많고 가격은 낮다. 약속은 비가역적이어야 신뢰할 수 있다.</li>
  <li><b>차별화 제품의 가격경쟁</b>: 베르트랑 역설 해소, 가격은 전략적 보완재, $p^*=\\tfrac{a+bc}{2b-d}$로 양(+)의 이윤.</li>
  <li><b>차별화 제품의 쿠르노와 베르트랑</b>: $p^C-p^B=\\tfrac{\\gamma^2(\\alpha-c)}{4\\beta^2-\\gamma^2}>0,\\ \\pi^C>\\pi^B$. 순차적 가격경쟁에서는 후발자 이점($D_2=b\\,m_2,\\ m_1^L>m_2^F$).</li>
  <li><b>진입과 시장구조</b>: $(n^e+1)^2=(n^*+1)^3=\\tfrac{(a-c)^2}{be}$ → 사업 빼앗기 효과로 과잉 진입. 외생적 매몰비용이면 집중도 →0, 내생적 매몰비용이면 기업 수 상한 $\\bar n=1+\\tfrac14\\bigl(\\beta+\\sqrt{\\beta(\\beta+8)}\\bigr)$.</li>
  <li><b>시장지배력의 추정</b>: 행태 모수 $\\lambda$(완전경쟁 0, 쿠르노 $1/n$, 독점 1), $L=\\lambda/\\eta$. 식별에는 수요를 회전시키는 외생변수가 필요.</li>
  <li><b>크렙스-쉐인크만(부록)</b>: 용량 선택 후 가격경쟁 → $k^*=\\tfrac{a-c}{3b},\\ p^*=\\tfrac{a+2c}{3}$ (쿠르노 결과).</li>
  <li><b>PK 가격결정</b>: 예산원가에 마크업을 더해 사전적으로 가격을 관리, 가격은 내재적으로 안정적. 원가계산은 조업도 배부 → ABC → TDABC로 발전. 원가지향(직접원가→총원가→ABC)과 마크업지향(공정수익률·목표수익률·정제된 원가가산)은 서로 다른 차원. $P=[ADC_b][1+\\sum x_i][1+r]$, $P=[ATC_b]\\bigl[1+\\tfrac{TRR\\times VCA}{B\\times ATC_b}\\bigr]$. 진화 경로 a-b-c-f, a-b-e-f, a-d-e-f. TCP는 여전히 지배적이고 RCP는 입찰·수출 분야에서 증가. 장기적으로 산업 수명주기, 단기적으로 진입 위협과 노동생산성 변동이 마크업·원가 변동을 설명.</li></ul>
  <h3>참고문헌</h3>
  <ul class="refs">
  <li>Belleflamme, P., &amp; Peitz, M. (2015). <i>Industrial Organization: Markets and Strategies</i> (2nd ed.). Cambridge University Press.</li>
  <li>Bertrand, J. (1883). Book review of <i>Recherches sur les Principes Mathématiques de la Théorie des Richesses</i>. <i>Journal des Savants</i>, 499–508.</li>
  <li>Bresnahan, T. F. (1982). The oligopoly solution concept is identified. <i>Economics Letters</i>, 10(1–2), 87–92.</li>
  <li>Bresnahan, T. F., &amp; Reiss, P. C. (1990). Entry in monopoly markets. <i>Review of Economic Studies</i>, 57(4), 531–553.</li>
  <li>Bresnahan, T. F., &amp; Reiss, P. C. (1991). Entry and competition in concentrated markets. <i>Journal of Political Economy</i>, 99(5), 977–1009.</li>
  <li>Bulow, J., Geanakoplos, J., &amp; Klemperer, P. (1985). Multimarket oligopoly: Strategic substitutes and complements. <i>Journal of Political Economy</i>, 93(3), 488–511.</li>
  <li>Cooper, R., &amp; Kaplan, R. S. (1988). Measure costs right: Make the right decisions. <i>Harvard Business Review</i>, 66(5), 96–103.</li>
  <li>Cournot, A. A. (1838). <i>Recherches sur les Principes Mathématiques de la Théorie des Richesses</i>. Hachette.</li>
  <li>Dixit, A. K., &amp; Stiglitz, J. E. (1977). Monopolistic competition and optimum product diversity. <i>American Economic Review</i>, 67(3), 297–308.</li>
  <li>Ellickson, P. B. (2007). Does Sutton apply to supermarkets? <i>RAND Journal of Economics</i>, 38(1), 43–59.</li>
  <li>Gu, G. C. (2012). <i>Pricing, Price Stablility and Post-Keynesian Price Theory</i>. UMKC PhD Dissertation.</li>
  <li>Hotelling, H. (1929). Stability in competition. <i>The Economic Journal</i>, 39(153), 41–57.</li>
  <li>Johnson, H. T., &amp; Kaplan, R. S. (1987). <i>Relevance Lost: The Rise and Fall of Management Accounting</i>. Harvard Business School Press.</li>
  <li>Kaplan, R. S., &amp; Anderson, S. R. (2004). Time-driven activity-based costing. <i>Harvard Business Review</i>, 82(11), 131–138.</li>
  <li>Kreps, D. M., &amp; Scheinkman, J. A. (1983). Quantity precommitment and Bertrand competition yield Cournot outcomes. <i>Bell Journal of Economics</i>, 14(2), 326–337.</li>
  <li>Lau, L. J. (1982). On identifying the degree of competitiveness from industry price and output data. <i>Economics Letters</i>, 10(1–2), 93–99.</li>
  <li>Mankiw, N. G., &amp; Whinston, M. D. (1986). Free entry and social inefficiency. <i>RAND Journal of Economics</i>, 17(1), 48–58.</li>
  <li>Schelling, T. C. (1960). <i>The Strategy of Conflict</i>. Harvard University Press.</li>
  <li>Singh, N., &amp; Vives, X. (1984). Price and quantity competition in a differentiated duopoly. <i>RAND Journal of Economics</i>, 15(4), 546–554.</li>
  <li>Spence, M. (1976). Product selection, fixed costs, and monopolistic competition. <i>Review of Economic Studies</i>, 43(2), 217–235.</li>
  <li>Stackelberg, H. von (1934). <i>Marktform und Gleichgewicht</i>. Julius Springer.</li>
  <li>Sutton, J. (1991). <i>Sunk Costs and Market Structure</i>. MIT Press.</li>
  <li>Tirole, J. (1988). <i>The Theory of Industrial Organization</i>. MIT Press.</li>
  <li>Varian, H. R. (2010). <i>Intermediate Microeconomics: A Modern Approach</i> (8th ed.). Norton.</li>
  <li>이준구·이창용 (2019). <i>경제학원론</i> (6판). 문우사.</li>
  <li>박정수 (2022). <i>산업조직론</i>. 율곡출판사.</li></ul>`,
  params:[] },
];

const NEW_STEPS = {
sutton:[
 ["Step 1. 품질 1단위당 가격은 모든 기업에서 같다","<p>소비자는 품질 1단위를 가장 싸게 살 수 있는 기업에서 산다. A가 품질 2를 10원에 팔면 단위당 5원이므로, 품질 1인 B가 5원보다 비싸면 아무도 B에서 사지 않는다.</p>$$\\frac{p_i}{s_i}=\\frac{p_j}{s_j}\\equiv\\theta$$<p>$X\\equiv\\sum_j s_jq_j$이면 $R=\\sum p_iq_i=\\theta X$이므로</p>$$\\theta=\\frac{R}{\\sum_j s_jq_j},\\qquad \\frac{d\\theta}{dq_i}=-\\frac{s_i}{R}\\,\\theta^2$$"],
 ["Step 2. 기업 $i$의 1계 조건","<p>$p_i=\\theta s_i$이므로 $\\pi_i=(\\theta s_i-c)q_i$.</p>$$\\frac{d\\pi_i}{dq_i}=\\underbrace{(\\theta s_i-c)}_{\\text{추가 판매의 마진}}+\\underbrace{s_iq_i\\frac{d\\theta}{dq_i}}_{\\text{가격 하락 효과}}=0$$<p>$d\\theta/dq_i$를 대입하면 $\\theta s_i-c=s_i^2q_i\\theta^2/R$. 양변에 $R/(s_i\\theta^2)$를 곱하면</p>$$s_iq_i=\\frac{R}{\\theta}-\\frac{cR}{\\theta^2s_i}$$"],
 ["Step 3. 균형 가격 $\\theta$","<p>$n$개 기업에 대해 합하고 $S\\equiv\\sum_j1/s_j$, $\\sum s_iq_i=R/\\theta$를 쓰면</p>$$\\frac R\\theta=\\frac{nR}\\theta-\\frac{cR}{\\theta^2}S\\;\\Rightarrow\\;1=n-\\frac{cS}\\theta\\;\\Rightarrow\\;\\boxed{\\theta=\\frac{cS}{n-1}}$$<p>기업 수가 많을수록 품질 1단위당 가격이 낮다.</p>"],
 ["Step 4. 생산량","<p>상대적 품질 열위 지표 $w_i\\equiv\\dfrac{n-1}{s_iS}$를 정의하면 $\\dfrac{c}{\\theta s_i}=w_i$, $\\dfrac R\\theta=\\dfrac{R(n-1)}{cS}$이므로</p>$$q_i=\\frac Rc\\,w_i(1-w_i)$$<p>판매가 양(+)이려면 $w_i<1$: 품질이 지나치게 낮은 기업은 팔 수 없다.</p>"],
 ["Step 5. 마진과 이윤","$$p_i-c=c\\Bigl(\\frac1{w_i}-1\\Bigr)\\;\\Rightarrow\\;(p_i-c)q_i=\\boxed{\\Bigl(1-\\frac{n-1}{s_iS}\\Bigr)^2R}$$"],
 ["외생적 품질: 기업 수에 상한 없음","<p>모든 $s_i=s$이면 $S=n/s$, $w_i=\\tfrac{n-1}n$, $1-w_i=\\tfrac1n$. 영업이윤은 $R/n^2$이고 영(0) 이윤 조건은</p>$$\\frac{M\\sigma y}{n^2}-e-C(s)=0\\;\\Rightarrow\\;n^e=\\sqrt{\\frac{M\\sigma y}{e+C(s)}}$$<p>고정비용이 시장 규모와 무관하므로 $n^e\\propto\\sqrt M$. 시장 4배 → 기업 수 약 2배, 집중도에 하한이 없다.</p>"],
 ["내생적 품질: 기업 $i$의 품질 선택","<p>다른 기업이 모두 $\\hat s$, 기업 $i$가 $s_i$를 고르면 $s_iS=1+(n-1)s_i/\\hat s$이고</p>$$w_i=\\frac1{X(s_i)},\\quad X(s_i)\\equiv\\frac1{n-1}+\\frac{s_i}{\\hat s}\\quad(\\text{상대 품질})$$$$\\text{이윤}=\\Bigl(1-\\frac1{X(s_i)}\\Bigr)^2R-C(s_i),\\qquad C(s_i)=\\alpha s_i^{\\beta}\\ (\\alpha>0,\\beta>1)$$<p>$\\beta$가 작을수록 품질을 높이기 쉽다.</p>"],
 ["품질의 1계 조건과 균형 품질","$$\\underbrace{2\\Bigl(1-\\frac1X\\Bigr)\\frac1{X^2}\\cdot\\frac1{\\hat s}R}_{\\text{한계수입}}=\\underbrace{\\alpha\\beta s_i^{\\beta-1}}_{\\text{한계비용}}$$<p>대칭 균형 $X=\\tfrac n{n-1}$, $1-\\tfrac1X=\\tfrac1n$를 대입하면</p>$$s^*=\\Bigl(\\frac{2R}{\\alpha\\beta}\\frac{(n-1)^2}{n^3}\\Bigr)^{1/\\beta},\\qquad \\boxed{C(s^*)=\\frac2\\beta\\frac{(n-1)^2}{n^3}R}$$<p>품질 지출이 시장 규모 $R$에 비례한다 → <b>내생적 매몰비용</b>.</p>"],
 ["순이윤과 $g(n)$","$$\\frac{M\\sigma y}{n^2}-e-\\frac2\\beta\\frac{(n-1)^2}{n^3}M\\sigma y=\\frac{M\\sigma y}{n^3}\\underbrace{\\Bigl(n-\\frac2\\beta(n-1)^2\\Bigr)}_{g(n)}-e$$<p>$M$이 아주 크면 $e$는 무시되고 부호는 $g(n)$이 결정한다. 영업이윤과 품질비용이 <i>모두</i> $M$에 비례하므로 $g(n)<0$이면 $M$을 키워도 순이윤이 양(+)이 될 수 없다.</p>"],
 ["기업 수의 상한 $\\bar n$","$$g(n)>0\\;\\Leftrightarrow\\;2n^2-(4+\\beta)n+2<0,\\qquad (4+\\beta)^2-16=\\beta(\\beta+8)$$$$\\boxed{n<\\bar n\\equiv1+\\frac14\\Bigl(\\beta+\\sqrt{\\beta(\\beta+8)}\\Bigr)}$$<p>$\\beta=5$: $\\bar n\\approx4.27$, $g(4)=0.4>0$, $g(5)=-1.4<0$ → 시장이 아무리 커져도 많아야 4개 기업, 즉 <b>자연과점</b>(natural oligopoly). $\\beta=2,5,10,20$일 때 $\\bar n=2.62,\\,4.27,\\,6.85,\\,11.92$.</p>"]],

kreps:[
 ["2단계: 잔여수요","<p>$p_1<p_2$이면 기업 2의 잔여수요는 시장수요를 $k_1$만큼 왼쪽으로 평행이동한 것이다.</p>$$\\widehat D_2(p_2)=D(p_2)-k_1\\ \\ (D(p_2)\\ge k_1)$$"],
 ["비용 0의 반응함수","$$r(k_2)=\\arg\\max_q\\,qP(q+k_2)\\;\\Rightarrow\\;a-2bq-bk_2=0\\;\\Rightarrow\\;r(k_2)=\\frac{a-bk_2}{2b},\\quad R(k_2)=\\frac{(a-bk_2)^2}{4b}$$"],
 ["경우 I: $k_1\\le r(k_2)$, $k_2\\le r(k_1)$","<p>시장청산가격 $p^{**}=a-b(k_1+k_2)$가 2단계 균형이다.</p><p>가격 인하는 이미 용량을 모두 팔고 있으므로 수입만 줄인다. 가격 인상은 잔여수요만 팔게 되는데 수입 $qP(q+k_2)$는 $q=r(k_2)$에서 극대이고 $k_1\\le r(k_2)$이므로 $[0,k_1]$에서 증가함수여서, 판매량을 줄이면 수입이 줄어든다. 조건은 $2bk_1+bk_2\\le a$, $2bk_2+bk_1\\le a$.</p>"],
 ["경우 II: $k_1>r(k_2)$","<p>순수전략 균형이 없다(혼합전략). 용량이 큰 기업의 기대수입은 자기 용량과 무관하다.</p>$$\\text{수입}_1=\\begin{cases}k_1(a-bk_1-bk_2),&k_1\\le r(k_2)\\\\(a-bk_2)^2/(4b),&k_1>r(k_2)\\end{cases}$$<p>수입은 고정이고 용량비용 $ck_1$만 늘어나므로 $k_1>r(k_2)$는 최적이 아니다.</p>"],
 ["1단계: 용량 선택","$$\\pi_1=(a-bk_1-bk_2)k_1-ck_1\\;\\Rightarrow\\;k_1^*(k_2)=\\frac{a-c}{2b}-\\frac{k_2}2$$<p>쿠르노 반응함수와 같다. $c>0$이므로 $k_1^*(k_2)<r(k_2)$.</p>"],
 ["대칭 균형과 경우 I 확인","$$k_1^*=k_2^*=\\frac{a-c}{3b},\\qquad p^*=a-b\\cdot\\frac{2(a-c)}{3b}=\\frac{a+2c}3,\\qquad \\pi^*=\\frac{(a-c)^2}{9b}$$<p>경우 I 확인: $r(k^*)=\\tfrac{2a+c}{6b}\\ge\\tfrac{a-c}{3b}\\Leftrightarrow 2a-2c\\le 2a+c$. 혼합전략까지 허용해도 균형 결과는 쿠르노뿐이다(원 논문 명제 2).</p>"],
 ["수치 예시 ($a=12,b=1,c=3$)","<p>$r(k_2)=6-k_2/2$, $k_1^*(k_2)=4.5-k_2/2\\Rightarrow k^*=3$. 2단계 가격 $p^*=12-6=6$, 이윤 $(6-3)\\times3=9$. 사전 용량이 없는 동질재 베르트랑이면 $p^*=3$, 이윤 0.</p>"],
 ["단순 증명 ($b=1$, $c<a<\\tfrac43c$; Belleflamme and Peitz, 2015)","<p>(i) 독점수입 $a^2/4$보다 많은 용량비용을 쓰지 않는다: $k_i\\le a^2/(4c)$. (ii) 2단계 균형은 $p^{**}=a-k_1-k_2$. (iii) $p_2>p^{**}$의 이탈은 수입 $p_2(a-p_2-k_1)$이 $\\bar p_2=(a-k_1)/2$에서 극대인 포물선이므로, $p^{**}>\\bar p_2\\Leftrightarrow a>k_1+2k_2$이면 손해다. $k_1+2k_2\\le\\tfrac34\\,a^2/c$이고 $a<\\tfrac43c\\Leftrightarrow\\tfrac34a^2/c<a$이므로 항상 성립한다. (iv) 축약 이윤 $\\bar\\pi_1=(a-k_1-k_2)k_1-ck_1$이 쿠르노이므로 $k_i^*=(a-c)/3$.</p>"]],

pk:[
 ["예시: 제품 A와 B","<p>제품 A(대량, 9,000단위), 제품 B(소량 주문, 1,000단위). 간접비는 생산준비 비용 100,000원이고 생산준비는 A 10회, B 40회.</p>"],
 ["Step 1. 전통적 배부 (생산량 기준)","$$\\frac{100{,}000}{9{,}000+1{,}000}=10\\text{원/단위}\\;\\Rightarrow\\;A:\\ 90{,}000\\text{원},\\quad B:\\ 10{,}000\\text{원}$$"],
 ["Step 2. ABC 배부 (생산준비 횟수 기준)","$$\\frac{100{,}000}{10+40}=2{,}000\\text{원/회}\\;\\Rightarrow\\;A:\\ 20{,}000\\text{원},\\quad B:\\ 80{,}000\\text{원}$$"],
 ["Step 3. 단위당 간접비","<table class=\"tx\"><tr><th></th><th>제품 A</th><th>제품 B</th></tr><tr><td>전통적 배부</td><td>90,000원 (단위당 10원)</td><td>10,000원 (단위당 10원)</td></tr><tr><td>ABC 배부</td><td>20,000원 (단위당 약 2.2원)</td><td>80,000원 (단위당 80원)</td></tr></table>"],
 ["교차보조 (cross-subsidization)","<p>전통적 배부는 생산준비를 많이 소비한 소량 제품 B의 원가를 낮게, 대량 제품 A의 원가를 높게 잡는다. 이 원가로 가격을 정하면 A가 B를 보조한다. 위 슬라이더에서 준비 횟수와 마크업을 바꿔 두 가격의 차이를 확인한다.</p>"],
 ["원가지향 가격결정의 발전","$$\\text{직접원가}\\;\\longrightarrow\\;\\text{총원가}\\;\\longrightarrow\\;\\text{ABC 원가}$$$$P=[ADC_b][1+k]\\;\\to\\;P=[ATC_b][1+r]\\;\\to\\;P=[ADC_b]\\Bigl[1+\\sum x_i\\Bigr][1+r]$$"],
 ["목표수익률 가격결정","$$P=[ATC_b]\\Bigl[1+\\frac{TRR\\times VCA}{B\\times ATC_b}\\Bigr]=ATC_b+\\frac{TRR\\times VCA}{B}$$<p>결과표의 마지막 줄이 $TRR$, $VCA$ 슬라이더로 계산한 값이다($B$=10,000단위).</p>"]],

exercises:[
 ["1(a) 비대칭 쿠르노","<p>$a=100,\\ b=2$. 반응함수 $q_1=22.5-\\tfrac{q_2}2,\\ q_2=20-\\tfrac{q_1}2$.</p>$$q_1^*=\\frac{a-2c_1+c_2}{3b}=\\frac{100}{6}\\approx16.67,\\quad q_2^*=\\frac{a-2c_2+c_1}{3b}=\\frac{70}{6}\\approx11.67$$$$Q=28.33,\\quad P=100-2Q\\approx43.33$$"],
 ["1(b) 기업 1이 선도자","$$q_1^S=\\frac{a-2c_1+c_2}{2b}=25,\\quad q_2^S=\\frac{a-c_2}{2b}-\\frac{q_1^S}2=20-12.5=7.5,\\quad P=35$$<p>$\\pi_1=625,\\ \\pi_2=112.5$. 쿠르노($\\pi_1\\approx555.6$, $\\pi_2\\approx272.2$)보다 선도자 이윤은 늘고 추종자 이윤은 준다.</p>"],
 ["1(c) 기업 2가 선도자","$$q_2^S=\\frac{a-2c_2+c_1}{2b}=17.5,\\quad q_1^S=\\frac{a-c_1}{2b}-\\frac{q_2^S}2=22.5-8.75=13.75,\\quad P=37.5$$<p>$\\pi_1\\approx378.1,\\ \\pi_2=306.25$. 비용이 높은 기업도 선도자가 되면 쿠르노 때($\\approx272.2$)보다 이윤이 늘지만, 기업 1이 선도할 때의 총생산량($32.5$)보다 총생산량이 적다($31.25$).</p>"],
 ["2. 차별화 베르트랑","<p>$a=50,\\ b=2,\\ d=1,\\ c=5$.</p>$$p^*=\\frac{a+bc}{2b-d}=\\frac{60}{3}=20,\\qquad q^*=50-2(20)+20=30,\\qquad \\pi^*=(20-5)\\times30=450$$"],
 ["3. 러너지수와 HHI","<p>기업 $i$의 1계 조건 $P+P'(Q)q_i=c$에서 $P-c=-P'(Q)q_i$. 양변을 $P$로 나누고 $q_i=s_iQ$를 쓰면</p>$$L_i=\\frac{P-c}{P}=-P'(Q)\\frac QP\\,s_i=\\frac{s_i}{\\eta}\\qquad(\\eta=-\\tfrac{dQ}{dP}\\tfrac PQ)$$<p>시장 평균(점유율 가중) 러너지수는 $\\sum s_iL_i=\\dfrac{\\sum s_i^2}{\\eta}=\\dfrac{HHI}{\\eta}$. 대칭이면 $s_i=1/n$이므로 $L=\\dfrac1{n\\eta}=\\dfrac{HHI}{\\eta}$.</p>"],
 ["7. 자유진입과 사회적 최적","$$(n^e+1)^2=\\frac{(a-c)^2}{be}=\\frac{90^2}{100}=81\\;\\Rightarrow\\;n^e=8$$$$(n^*+1)^3=81\\;\\Rightarrow\\;n^*+1\\approx4.33,\\quad n^*\\approx3.33$$<p>정수로는 $W(3)\\approx3496.9>W(4)=3488$이므로 사회적 최적은 3개다. 자유진입 8개는 과잉 진입이다(사업 빼앗기 효과). 그래프에서 진입비용 슬라이더를 움직여 보자.</p>"]]
};

const NOTES = {
cournot:`<h3>PBL 과제 1: 쿠르노 경쟁과 담합</h3>
<p class="key">국내 이동통신 3사(SK텔레콤·KT·LG유플러스)가 5G 요금제 시장에서 쿠르노식 경쟁을 한다고 가정하자. 세 기업의 서비스를 동질적 재화로 단순화하고 역수요 $P=100-Q$, 각사의 한계비용 $c=10$으로 둔다.</p>
<ul><li>쿠르노-내시 균형에서 각사의 가입자 수, 요금 수준, 이윤을 구하라.</li>
<li>세 기업이 담합(cartel)하여 독점이윤을 균등하게 나눈다면 각사의 이윤은?</li>
<li>정부의 경쟁정책(공정거래법)이 이 시장의 균형에 어떤 영향을 미칠 수 있는지 논하라.</li></ul>
<p><b>힌트</b> ($n$기업 쿠르노): $q(n)=\\dfrac{a-c}{b(n+1)},\\ P(n)=\\dfrac{a+nc}{n+1},\\ \\pi(n)=\\dfrac1b\\Bigl(\\dfrac{a-c}{n+1}\\Bigr)^2$</p>
<p><b>참고 계산</b> ($n=3$): $q=22.5,\\ P=32.5,\\ \\pi=506.25$. 담합이면 독점이윤 $\\tfrac{(a-c)^2}{4b}=2025$를 3등분해 각사 $675$.</p>
<p class="warn">주의: 담합이 유지되려면 이탈에 대한 보복이 가능하도록 기업들이 반복적으로 상호작용해야 한다. 이러한 반복게임 분석은 이 장의 범위를 벗어난다.</p>
<h3>쿠르노 모형과 정책</h3>
<ul><li>기업 수 증가 → 균형 가격 하락. 그러나 자유진입은 사업 빼앗기 효과로 과잉 진입을 낳을 수 있다.</li>
<li>비용 절감(기술혁신) → 더 효율적인 기업이 시장 점유율을 늘린다.</li></ul>`,

bertrand:`<h3>사례: 항공권 가격전쟁</h3>
<p class="key">LCC가 신규 노선에 진입할 때의 가격전쟁은 베르트랑 경쟁과 닮았다. 그러나 시간대·서비스·마일리지 차별화와 슬롯 제약 때문에 가격이 한계비용까지 떨어지지는 않는다.</p>
<h3>역설이 현실에 없는 이유</h3>
<ul><li>생산용량 제약 → 부록 크렙스-쉐인크만 탭: 용량을 먼저 정하면 쿠르노 결과가 나온다.</li>
<li>제품 차별화 → 제품 차별화 탭</li><li>반복게임 (이 장의 범위 밖)</li><li>규모의 비경제</li></ul>
<h3>정책 함의</h3>
<ul><li>베르트랑 역설은 담합 유인이 강하다는 뜻이므로 담합 규제(경쟁법)가 필요하다.</li></ul>`,

stackelberg:`<h3>선도자 이점과 그 원인</h3>
<ul><li>선도자는 먼저 생산량을 공표해 <b>사전 약속</b>(commitment)의 효과를 얻는다.</li>
<li>선도자 이점은 수량이 <b>전략적 대체재</b>이기 때문에 생긴다: 선도자가 많이 생산하면 추종자는 생산을 줄인다.</li>
<li>가격처럼 <b>전략적 보완재</b>이면 오히려 <b>후발자 이점</b>이 나타난다(순차적 가격경쟁).</li></ul>
<p><b>쿠르노 vs. 스타켈베르크</b> ($a=10,b=1,c=1$, 위 공식으로 계산한 값):</p>
<table class="tx"><tr><th></th><th>$q_1$</th><th>$q_2$</th><th>$Q$</th><th>$P$</th><th>$\\pi_1$</th><th>$\\pi_2$</th></tr>
<tr><td>쿠르노</td><td>3</td><td>3</td><td>6</td><td>4</td><td>9</td><td>9</td></tr>
<tr><td>스타켈베르크</td><td>4.5</td><td>2.25</td><td>6.75</td><td>3.25</td><td>10.125</td><td>5.0625</td></tr></table>
<p class="key">교훈: 총생산량은 쿠르노보다 크고 가격은 더 낮아 소비자에게 유리하다. 선도자 이윤은 늘고 추종자 이윤은 준다.</p>
<h3>PBL 과제 2: 스마트폰 시장의 선도자 이점</h3>
<p class="key">국내 스마트폰 시장에서 삼성전자가 선도자, 애플이 추종자라고 가정하자. 삼성전자의 신제품 발표와 출시가 애플의 전략에 미치는 영향을 스타켈베르크 모형으로 분석하라.</p>
<ul><li>삼성전자가 새 모델을 대규모로 생산하겠다고 먼저 발표하면 애플은 어떤 전략적 반응을 보일까?</li>
<li>선도자 이점이 실현되기 위한 핵심 조건은? '사전 약속의 신뢰성'이 중요한 이유를 설명하라.</li>
<li>현실에서는 애플이 단순한 추종자가 아니다. 이를 어떻게 모형화할 수 있을지 논하라.</li></ul>
<h3>한 명의 선도자와 내생적인 추종자 수</h3>
<p><b>특허 만료 의약품 시장</b>: 특허권자는 선도자, 복제약 생산자는 추종자다. 특허 만료를 앞둔 특허권자가 가격을 내리는 것은 진입하는 복제약 기업 수를 줄이려는 행동으로 해석된다.</p>
<ul><li>전략변수가 수량이든 가격이든 <i>선도자가 항상 추종자보다 공격적으로 행동</i>한다(더 많은 수량, 더 낮은 가격).</li>
<li>선도자는 자신의 선택이 추종자의 반응뿐 아니라 <b>진입하는 기업 수</b>에도 영향을 준다는 점을 고려하기 때문이다.</li>
<li>이때는 전략변수의 성질(대체재·보완재)이 상대적으로 덜 중요해진다.</li></ul>
<h3>약속과 신뢰성</h3>
<p>지금까지 선도자가 자신의 선택을 <b>약속</b>할 수 있다고 암묵적으로 가정했다.</p>
<p><b>셸링(Schelling, 1960)의 갈등 분석</b></p>
<ul><li><b>위협</b>(threat): 상대가 특정 행동을 하면 처벌하겠다 → 그 행동을 <i>막는 것</i>이 목적</li>
<li><b>약속</b>(promise): 상대가 특정 행동을 하면 보상하겠다 → 그 행동을 <i>유도하는 것</i>이 목적</li>
<li>효과가 있으려면 <b>신뢰할 수 있어야</b>(credible) 한다: 실제 그 상황이 왔을 때 처벌·보상을 실행하는 것이 당사자에게 이익이 되도록 공약으로 바뀌어야 한다.</li>
<li>방법: 행동을 <b>비가역적</b>(irreversible)으로 만든다.</li></ul>
<p class="key"><b>약속의 역설</b>(paradox of commitment): 자신의 선택지를 스스로 제한함으로써 오히려 상대의 행동을 자신에게 유리한 방향으로 이끌 수 있다.</p>
<p><b>배를 불태운 코르테스 (1519)</b>: 스페인의 정복자 에르난 코르테스는 멕시코에 상륙한 직후 타고 온 배를 불태우라고 명령한 것으로 전해진다. 돌아갈 수단을 스스로 없애 포기할 선택지를 제거했고, 부하의 결의뿐 아니라 상대에게도 결코 물러서지 않는다는 신뢰할 수 있는 신호가 되었다.</p>
<p><b>기업은 어떻게 비가역성을 확보하는가?</b></p>
<ul><li><b>수량</b>: 생산설비를 미리 설치한다. 설비 투자가 매몰비용이면 되돌릴 수 없어 신뢰할 수 있는 수량 약속이 된다 — 크렙스-쉐인크만 모형의 용량 선택.</li>
<li><b>가격</b>: 최혜고객 조항(most-favoured customer clause)으로 나중에 가격을 내리기 어렵게 만들거나, 카탈로그를 인쇄해 가격을 미리 공표한다.</li></ul>
<h3>정책 함의</h3>
<ul><li>선도자 우위 → 선점 투자·용량 확대가 경쟁 전략이 된다.</li><li>정부가 국내 기업을 전략적 선도자로 지원한다(전략적 무역정책).</li></ul>`,

spne:`<p>그림 6-1은 쿠르노·담합·스택켈베르크 점들을 한 평면에 놓고 비교한다. 오른쪽 막대 그래프의 이윤 비교에서 W는 둘 다 선도자 수량을 고르는 경우라 이윤이 0이다. 선도자가 정해지지 않으면 어느 기업이 선도할지 다음 탭(선도·추종 게임)에서 다룬다.</p>`,

differentiated:`<h3>제품 차별화 (product differentiation)</h3>
<p>소비자가 같은 범주의 상품이라도 브랜드, 품질, 디자인, 위치, 서비스 수준 등에 따라 서로 다른 재화로 인식하는 현상.</p>
<ul><li><b>수직적 차별화</b>: 모든 소비자가 품질이 높은 제품을 선호하되 지불용의(WTP)에 차이가 있다. 예) 고급 자동차 vs. 경차</li>
<li><b>수평적 차별화</b>: 소비자 취향이 다양해 어떤 소비자는 A, 다른 소비자는 B를 선호한다. 예) 초콜릿 맛 vs. 바닐라 맛 아이스크림</li></ul>
<p class="key">베르트랑 역설의 해소: 한 기업이 가격을 내려도 경쟁사 제품을 선호하는 소비자가 완전히 이탈하지 않는다 ⇒ 가격이 한계비용보다 높게 유지되고 이윤이 양(+)이다.</p>
<h3>비교정태의 함정: $d$만 늘리면 시장이 함께 커진다</h3>
<p>$a,b$를 고정하고 $d$만 늘리면 $p^*=\\dfrac{a+bc}{2b-d}$가 <i>상승</i>한다. "동질재일수록 가격이 높다"는 뜻일까? 아니다. 두 기업이 같은 가격 $p$를 매길 때 각 기업 판매량은 $D_i(p,p)=a-(b-d)p$이므로, $d$가 늘면 시장수요의 기울기 $b-d$가 줄어 <b>모든 가격에서 시장 전체 수요가 증가</b>한다. 대체성 증가와 시장 규모 확대가 섞인 비교다.</p>
<p>순수한 대체성 효과를 보려면 시장수요의 기울기 $s\\equiv b-d>0$과 $a$를 고정한다. 그러면 $b=s+d$도 함께 늘고, 가격을 1원 올릴 때 잃는 고객 $b$명은 <b>경쟁사로 옮겨 가는 $d$명 + 시장을 떠나는 $s$명</b>이다. 가까운 대체재일수록 $d$가 커져 전환율 $d/b=d/(s+d)\\to1$이다.</p>
$$p^*-c=\\frac{a-sc}{2s+d}$$
<ul><li>$d=0$ (독립시장): 독점가격 $(a-sc)/(2s)$</li><li>$d\\uparrow$ (가까운 대체재): 마크업 하락</li><li>$d\\to\\infty$ (동질재 극한): $p^*\\to c$ ⇒ <b>베르트랑 역설</b></li></ul>
<p>예: $a=12,\\ c=0,\\ s=1.5$ 고정. $d=0.5$($b=2$)이면 $p_i=3+0.125p_j,\\ p^*=12/3.5\\approx3.43$. $d=1.5$($b=3$)이면 $p_i=2+0.25p_j,\\ p^*=12/4.5\\approx2.67$. $d$ 증가의 두 효과는 기울기 $d/(2b)$ 상승(전략적 보완성 강화)과 절편 $a/(2b)$ 하락(가격 인상으로 잃는 고객 증가)인데 절편 효과가 더 커서 균형가격이 <b>하락</b>한다.</p>
<h3>차별화 쿠르노의 예</h3>
<p>$\\alpha-c=9,\\ \\beta=1$이면 $q_1=4.5-\\tfrac\\gamma2q_2$, $q^*=\\dfrac9{2+\\gamma}$. $\\gamma=1$이면 $q^*=3$, $\\gamma=0.5$이면 $3.6$, $\\gamma=0$(독립시장)이면 독점 생산량 $4.5$. $\\gamma$가 클수록 반응함수가 가파르게 우하향하고 균형 생산량이 작다.</p>
<h3>쿠르노와 베르트랑의 비교 (대칭 비용)</h3>
<table class="tx"><tr><th></th><th>쿠르노</th><th>베르트랑</th></tr>
<tr><td>마크업</td><td>$p^C-c=\\dfrac{\\beta(\\alpha-c)}{2\\beta+\\gamma}$</td><td>$p^B-c=\\dfrac{(\\beta-\\gamma)(\\alpha-c)}{2\\beta-\\gamma}$</td></tr>
<tr><td>비교</td><td colspan="2">$p^C-p^B=\\dfrac{\\gamma^2(\\alpha-c)}{4\\beta^2-\\gamma^2}>0,\\quad \\pi^C>\\pi^B$</td></tr></table>
<h3>가격인가 수량인가: 적절한 모형의 선택</h3>
<p>독점에서는 가격을 정하든 수량을 정하든 결과가 같다. 그러나 과점에서는 가격경쟁과 수량경쟁이 서로 다른 <b>잔여수요</b>(residual demand)를 만들어 결과가 달라진다.</p>
<ul><li><b>가격경쟁</b>: 상대가 가격 $p_2$를 고정하면 상대는 $p_2$에서 생기는 어떤 수요라도 공급할 용의가 있다. 기업 1의 잔여수요는 $p_1<p_2$이면 시장 전체 수요, $p_1>p_2$이면 0 ⇒ 가격 변화에 <i>매우 민감</i></li>
<li><b>수량경쟁</b>: 상대가 수량 $q_2$를 고정하면 상대는 어떤 가격이 형성되든 $q_2$를 판다. 기업 1의 잔여수요는 시장수요 $-q_2$ ⇒ 가격 변화에 <i>덜 민감</i></li></ul>
<p>실제 기업의 행동과 모형 선택:</p>
<ul><li>가격을 고정하고 그 가격에서 어떤 수량이든 판매 ⇒ <b>가격경쟁</b> 모형. 생산능력 제약이 없고 가격 조정이 수량 조정보다 어려운 경우. 예) 카탈로그로 가격을 공표하는 통신판매업</li>
<li>수량을 고정하고 어떤 가격에든 판매 ⇒ <b>수량경쟁</b> 모형. 생산능력이 제한되고 수량 조정이 더 어려운 경우. 예) 항공 좌석·호텔 객실을 미리 확보하는 패키지 여행업</li>
<li><b>기술의 영향</b>: 주문형 인쇄(print-on-demand) → 가격경쟁, 대량 일괄 인쇄(batch printing) → 수량경쟁</li></ul>
<p class="key">크렙스-쉐인크만 정리(부록 탭): 기업이 먼저 용량을 고정하면 가격으로 경쟁하더라도 수량경쟁(쿠르노)의 결과가 나온다.</p>
<h3>순차 게임: 후발자 이점</h3>
<p>순차 수량경쟁(전략적 대체재)에서는 선도자가 더 많이 생산해 <b>선도자 이점</b>이 생기고, 순차 가격경쟁(전략적 보완재)에서는 선도자가 더 높은 가격을 매겨 <b>후발자 이점</b>이 생긴다.</p>`,

entry:`<h3>이 절의 학습목표</h3>
<ul><li>진입 결정을 분석하고, 자유진입하에서 들어오는 기업 수와 사회계획자가 선택할 기업 수를 비교한다.</li>
<li>외생적 매몰비용 산업과 내생적 매몰비용 산업을 구별하고, 시장 규모가 시장집중도에 미치는 영향을 분석한다.</li></ul>
<p>지금까지는 (내생적 추종자 수의 경우를 제외하면) 기업 수가 주어져 있다고 보았다. 이는 진입 비용이 너무 커서 새 진입이 불가능하다는 암묵적 가정이다. 이 절에서는 진입 비용 외에 진입·퇴출 장벽이 없어 이윤을 얻을 수 있는 한 기업이 계속 진입한다.</p>
<h3>자유진입 균형의 성질</h3>
<p>기존 기업은 손실을 보지 않고, 한 기업이 더 들어오면 손실을 본다. $e\\uparrow\\Rightarrow n^e\\downarrow$.</p>
<p><b>미국 소도시의 진입 (Bresnahan and Reiss, 1990, 1991)</b>: 이윤 마진이 고정비용을 충당할 때 진입하고, 진입이 늘수록 이윤 마진이 줄어든다. 경쟁이 치열해진다는 예측과 부합한다.</p>
<h3>독점적 경쟁 (monopolistic competition)</h3>
<ul><li>많은 기업이 서로 다른 품종(variety)을 생산한다.</li><li>각 기업은 시장 전체에 비해 무시할 만큼 작다.</li>
<li>진입·퇴출 장벽이 없으므로 경제적 이윤은 0이다.</li><li>그럼에도 각 기업은 자기 품종에 대해 시장지배력을 가진다.</li></ul>
<p>대표 모형은 스펜스(Spence, 1976), 딕싯-스티글리츠(Dixit and Stiglitz, 1977)의 S-D-S 모형이다. 새 품종의 진입은 <b>사업 빼앗기 효과</b>(사적 편익 &gt; 사회적 편익)와 <b>다양성의 편익</b>(진입 기업이 모두 전유하지 못함)을 함께 낳는다.</p>
<p class="key">교훈: 독점적 경쟁 시장은 과도한 진입도, 과소한 진입도 낳을 수 있다. 새 품종이 만드는 잉여 중 진입 기업이 얼마를 전유하는가에 달려 있다.</p>
<h3>산업집중도와 매몰비용</h3>
<p><b>외생적 매몰비용</b>: 진입 비용 $e$가 모형 안의 의사결정과 무관하다. 시장 규모 $\\uparrow\\Rightarrow\\pi(n)\\uparrow\\Rightarrow n^e\\uparrow$, 집중도 $\\downarrow$. 교훈: 시장 규모가 커질수록 산업집중도가 0에 접근한다.</p>
<p><b>내생적 매몰비용</b> (Sutton, 1991): 가격-비용 마진을 높이려는 전략적 투자(품질 개선, 광고, 공정 혁신). 시장이 커지면 기업들이 더 많이 투자해 늘어난 이윤을 경쟁적으로 소진하므로 기업 수에 상한이 생긴다. 교훈: 시장 규모가 무한히 커져도 균형 기업 수에 상한이 존재한다. (다음 탭 품질 내생화)</p>
<p><b>미국의 슈퍼마켓 (Ellickson, 2007)</b>: 1998년 51개 유통시장 모두 시장 규모와 무관하게 4~6개 체인이 지배했다. 평균 취급 품목 수는 1980년 약 14,000개 → 1994년 22,000개 → 2004년 30,000개로 늘었다.</p>
<h3>정책 함의</h3>
<ul><li>내생적 매몰비용 산업의 높은 집중도는 반드시 반경쟁적 행위의 결과가 아니다.</li></ul>`,

conduct:`<h3>시장지배력의 추정</h3>
<p>지금까지는 특정 게임을 가정하고 균형을 도출했다. 실증 연구에서는 관찰된 가격·수량으로 시장지배력의 크기를 추정한다. 대칭 기업, 동질재를 두고 수요를 $p=P(q,x)$, 한계비용을 $c(q,w)$라 하자. $x$는 수요에만 영향을 주고(소득, 대체재 가격), $w$는 비용에만 영향을 준다(투입요소 가격).</p>
<p><b>해석 1: 여러 시장구조를 하나의 모형에 포괄.</b> $\\lambda=0$이면 $MR=p$로 완전경쟁, $\\lambda=1$이면 시장 전체의 한계수입으로 독점, $\\lambda=1/n$이면 $n$기업 대칭 쿠르노다. 기업 $i$의 1계 조건 $p+P'(q)q_i=c$에 $q_i=q/n$을 넣으면 $p+\\tfrac1nP'(q)q=c$.</p>
<p><b>해석 2: 게임에 대한 불가지론.</b> 균형 조건을 정리하면 $p-c=-\\lambda P'(q)q$이므로</p>
$$L=\\frac{p-c(q,w)}{p}=-\\lambda\\frac{\\partial P}{\\partial q}\\frac qp=\\frac\\lambda\\eta$$
<h3>식별 문제</h3>
<p>선형 수요 $p=\\alpha_0-\\alpha_1q+\\alpha_2x$, 선형 한계비용 $c=\\beta_0+\\beta_1q+\\beta_2w$를 균형 조건에 넣으면 ($P'=-\\alpha_1$)</p>
$$p-\\lambda\\alpha_1q=\\beta_0+\\beta_1q+\\beta_2w\\;\\Rightarrow\\;p=\\beta_0+(\\beta_1+\\lambda\\alpha_1)\\,q+\\beta_2w$$
<p>수요가 $x$에 의해 평행이동만 하면 기울기 $\\beta_1+\\lambda\\alpha_1$만 추정되므로 $\\beta_1$과 $\\lambda$를 구별할 수 없다. 수요곡선을 <b>회전</b>시키는 외생변수가 있어야 $\\lambda$가 식별된다(Bresnahan, 1982; Lau, 1982).</p>`,

compare:`<h3>네 가지 모형의 비교</h3>
<table class="tx"><tr><th></th><th>완전경쟁</th><th>쿠르노</th><th>스타켈베르크</th><th>베르트랑</th></tr>
<tr><td>전략변수</td><td>--</td><td>생산량(동시)</td><td>생산량(순차)</td><td>가격(동시)</td></tr>
<tr><td>기업 수</td><td>다수</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td>시장가격</td><td>$c$</td><td>$\\frac{a+2c}3$</td><td>$\\frac{a+3c}4$</td><td>$c$</td></tr>
<tr><td>총생산량</td><td>$\\frac{a-c}b$</td><td>$\\frac{2(a-c)}{3b}$</td><td>$\\frac{3(a-c)}{4b}$</td><td>$\\frac{a-c}b$</td></tr>
<tr><td>각사 이윤</td><td>0</td><td>$\\frac{(a-c)^2}{9b}$</td><td>$\\frac{(a-c)^2}{8b}$(선도), $\\frac{(a-c)^2}{16b}$(추종)</td><td>0</td></tr>
<tr><td>소비자 후생</td><td>최대</td><td>중간</td><td>쿠르노보다 높음</td><td>최대</td></tr></table>
<h3>차별화 제품 (Singh–Vives 수요, 대칭 비용)과 순차 게임</h3>
<table class="tx"><tr><th></th><th>순차 수량경쟁 (스타켈베르크)</th><th>순차 가격경쟁</th></tr>
<tr><td>전략변수의 성질</td><td>전략적 대체재</td><td>전략적 보완재</td></tr><tr><td>선도자의 행동</td><td>더 많이 생산</td><td>더 높은 가격</td></tr><tr><td>결과</td><td>선도자 이점</td><td>후발자 이점</td></tr></table>
<h3>전략적 대체재와 전략적 보완재</h3>
<table class="tx"><tr><th></th><th>전략적 대체재 (생산량 경쟁)</th><th>전략적 보완재 (가격 경쟁)</th></tr>
<tr><td>의미</td><td>상대 생산량 ↑ ⇒ 내 최적 생산량 ↓</td><td>상대 가격 ↑ ⇒ 내 최적 가격 ↑</td></tr>
<tr><td>반응함수</td><td>우하향, $\\partial^2\\pi_1/\\partial q_1\\partial q_2<0$</td><td>우상향, $\\partial^2\\pi_1/\\partial p_1\\partial p_2>0$</td></tr>
<tr><td>예</td><td>쿠르노·스타켈베르크</td><td>차별화 제품 베르트랑</td></tr><tr><td>순차 게임</td><td>선도자 이점</td><td>후발자 이점</td></tr></table>
<p class="key">Bulow, Geanakoplos and Klemperer (1985): 기업이 어떤 전략변수를 택하는가가 경쟁 결과와 순차 게임의 유불리를 근본적으로 바꾼다.</p>
<h3>정책 함의</h3>
<ul><li><b>쿠르노·진입</b>: 기업 수 증가 → 가격 하락, 그러나 자유진입은 과잉 진입을 낳을 수 있다. 비용 절감 → 효율적인 기업의 점유율 확대.</li>
<li><b>스타켈베르크·약속</b>: 선도자 우위 → 선점 투자·용량 확대가 경쟁 전략. 정부가 국내 기업을 전략적 선도자로 지원(전략적 무역정책).</li>
<li><b>가격경쟁·매몰비용</b>: 베르트랑 역설 → 담합 유인이 강하므로 경쟁법 필요. 내생적 매몰비용 산업의 높은 집중도는 반드시 반경쟁적 행위의 결과가 아니다.</li></ul>`,

pk:`<h3>PBL 과제: 가격결정 방식 조사</h3>
<p class="key">국내 특정 산업(예: 자동차, 유통, 통신, 건설)의 기업들이 실제로 어떤 가격결정 방식을 쓰는지 조사하고, 확장 PK 가격결정 분류체계에 근거하여 분류하라.</p>
<ul><li>선정 기업의 가격결정 절차가 원가지향 분류체계 상 어디(직접원가/총원가/ABC 원가)에 해당하는지 판단하고 근거를 제시하라.</li>
<li>이윤 마크업이 공정수익률, 목표수익률, 정제된 원가가산 중 어느 유형에 가까운지 분석하라.</li>
<li>1980년대 이후 TCP에서 RCP로의 전환이 있었다면 그 배경(시장 경쟁 심화, IT 발전, 회계기준 변화 등)을 설명하라.</li>
<li>경기침체기와 확장기에 제품 가격이 어떻게 변동했는지 조사하고, 내재적·외재적 가격안정성 관점에서 설명하라.</li>
<li>어느 진화 경로(a-b-c-f 등)가 선정 산업에 가장 적합한지 논하라.</li></ul>`,

timing:`<p>여기서 이름은 그림 6-2의 보수행렬을 기준으로 한 표현이다. 선도자가 누구인지 정해져 있지 않으면 순수전략 균형이 둘이라 조정 문제가 남고, 이는 위 스타켈베르크 탭의 "약속과 신뢰성"과 이어진다. 먼저 비가역적으로 약속하는 쪽이 선도자가 된다.</p>`
};
