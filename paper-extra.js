const extra = {
en:{guideTitle:'From aggregate geometry to requirement-level evidence',guideIntro:'A guided account of the paper, with definitions, controlled examples and the scope of each result. Expand a panel to explore the argument.',contribTitle:'What is the contribution?',contribBody:'The record binds a declared requirement to its operands, frame, units, state and bound, then retains the measurement and availability at both revisions. Pairing is an ordinary join by requirement identity; the contribution is the explicit contract, availability semantics and replayable record—not a new matching algorithm.',relatedTitle:'How does this relate to existing work?',relatedBody:'Requirement checks, geometric preservation and repair feedback already exist. Hard-CAD combines declared requirement transitions with global material changes; an ordinary join of external checker outputs reproduces 80 of 84 transition labels. Four differences reflect different acceptance criteria.',scopeTitle:'Research scope and interpretation',scopeBody:'The results describe the studied cohort and should be interpreted within its sampling and protocol. Feedback comparisons describe observed outcomes, while dimension extraction and geometric entity binding are evaluated separately. Measurements retain an explicit availability status when a required operand is missing.',joinTitle:'How to read a case record',joinBody:'Start with cad15. Find the side bore in the contract, then compare the volume of material inside it before and after the edit.',joinAction:'Browse the examples on GitHub ↗',studyTitle:'When a global score misses a local failure',studyIntro:'Move the axis of the controlled shaft–guide example. The cross-section is schematic; the curve is calculated from the paper’s analytical construction.',offsetLabel:'Bore-axis offset e (mm)',play:'▶ Play animation',pause:'Ⅱ Pause',schematic:'Schematic, not to scale. The model applies only before contact (e < 0.15 mm).',clearanceExplain:'The bore radius is 5.15 mm and the shaft radius is 5.00 mm. The nominal clearance falls linearly as the axes separate.',nominal:'Nominal clearance',minimum:'Required minimum',computedIou:'Analytical IoU (approx.)',pass:'REQUIREMENT SATISFIED',fail:'REQUIREMENT VIOLATED',clearanceLimit:'Nominal geometry only. Independent ±0.01 mm radius bounds give a 0.01 mm worst-size gap at e = 0.12 mm; these are design bounds, not confidence intervals.',proofTitle:'Show the mathematical derivation',proofBody:'Let V ≈ 91,975.16 mm³ be the equal occupied volume and Δ(e) the symmetric difference. Then I(e) = (2V − Δ)/(2V + Δ), where Δ = 2h[πR² − A(R,e)] and A(R,e) = 2R² arccos(e/2R) − (e/2)√(4R² − e²). Here h = 20 mm and R = 5.15 mm. This derivation is restricted to the noncontact interval.',evidenceTitle:'Which requirements changed across revisions?',evidenceIntro:'The 84 requirement transitions are paired instances across 38 applicable revision pairs and 25 briefs. They are not 84 independent industrial mechanisms.',cc:'Clear → clear',vv:'Violated → violated',cv:'Clear → violated',vc:'Violated → clear',chartHelp:'Select a row to inspect its meaning. These are requirement-level counts, not the separate pair-level transition table.',chartNotes:['63 requirements remained clear across both measured endpoints.','19 requirements remained violated across both endpoints.','One previously clear requirement became violated: the cad15 side cut.','One previously violated requirement cleared: the cad30 cut.'],protocolTitle:'Experimental protocol and limitations',protocolBody:'Sixty trajectories were generated from 30 authored briefs under two local agent conditions. Forty-one pairs passed primary eligibility; 38 had applicable cut requirements. Of the 41 pairs, 34 retained identical program hashes and four more were volumetrically unchanged. Feedback experiments use different cohorts and budgets and cannot be pooled into these counts.',documentBody:'A retrospective 22-document audit found 13 explicit-unit dimension triples and recovered 12 with no unmatched outputs. The same cohort informed the extraction rule; this is not held-out semantic binding accuracy. Product, feature and frame identification remain open.',futureTitle:'Limitations and next experiments',futureBody:'Future work needs independently specified occurrences, features and states, ideally with native constraints or semantic PMI as held-out references. A controlled repair study should share its first proposal, hold budget and controller fixed, and include withheld checks. Rotation, deformation, loads and manufacturing require further state models and checks.'},
zh:{guideTitle:'从整体几何到逐项要求的证据',guideIntro:'按论文的定义、受控案例和研究边界阅读。展开各项了解论证。',contribTitle:'论文的贡献是什么？',contribBody:'记录将声明的要求绑定到对象、坐标系、单位、状态和边界，并保留两个版本的测量及可用状态。配对是按要求标识的普通连接；贡献是明确的契约、可用性语义和可重放记录，而非新的匹配算法。',relatedTitle:'它与已有研究有何关系？',relatedBody:'要求检查、几何保持和修复反馈已有先例。Hard-CAD 将声明要求的状态变化与整体材料变化放在一起；对外部检查器输出做普通连接可重现 84 个状态标签中的 80 个，四处差异来自验收条件。',scopeTitle:'研究范围与结果解读',scopeBody:'研究结果描述所分析的队列，解读时应结合抽样方式和实验协议。反馈实验报告观察到的结果，尺寸提取与几何实体绑定分别评估；缺少必要对象时，记录会保留明确的测量状态。',joinTitle:'怎样读一条案例记录',joinBody:'可以从 cad15 入手。在契约中找到侧孔，再对照修改前后的记录，看孔内各有多少材料。',joinAction:'在 GitHub 查看案例 ↗',studyTitle:'整体分数何时遗漏局部失败',studyIntro:'移动受控轴—导套案例中的轴线。截面为示意图；数值依据论文的解析构造计算。',offsetLabel:'孔轴偏移 e（mm）',play:'▶ 播放动画',pause:'Ⅱ 暂停',schematic:'示意图，不按比例；模型仅适用于接触前（e < 0.15 mm）。',clearanceExplain:'孔半径为 5.15 mm，轴半径为 5.00 mm；轴线分离时名义间隙线性下降。',nominal:'名义间隙',minimum:'要求的最小间隙',computedIou:'解析 IoU（约）',pass:'满足要求',fail:'违反要求',clearanceLimit:'这里只显示名义几何。独立的半径 ±0.01 mm 界限使 e = 0.12 mm 时最差尺寸间隙为 0.01 mm；这不是置信区间。',proofTitle:'展开数学推导',proofBody:'令相等的占据体积 V ≈ 91,975.16 mm³，对称差为 Δ(e)，则 I(e) = (2V − Δ)/(2V + Δ)，其中 Δ = 2h[πR² − A(R,e)]，A(R,e) = 2R² arccos(e/2R) − (e/2)√(4R² − e²)；h = 20 mm，R = 5.15 mm。该推导仅适用于未接触区间。',evidenceTitle:'修改前后，哪些要求的检查结果变了？',evidenceIntro:'84 条要求变化来自 38 对适用修订和 25 个任务，并非 84 个相互独立的工业机构。',cc:'畅通 → 畅通',vv:'违反 → 违反',cv:'畅通 → 违反',vc:'违反 → 畅通',chartHelp:'点击图表查看每类的含义。这是要求级计数，不是修订对级别计数。',chartNotes:['63 条要求在两个测量端点均保持畅通。','19 条要求在两个端点均保持违反。','1 条由畅通变为违反：cad15 侧切区域。','1 条由违反变为畅通：cad30 切除区域。'],protocolTitle:'实验协议与限制',protocolBody:'30 个作者编写的任务、两种本地智能体条件生成 60 条轨迹。41 对满足主要入选条件，其中 38 对有适用的切除要求。41 对中 34 对程序哈希相同，另有四对体积不变。反馈实验使用不同队列和预算，不能合并计算。',documentBody:'对 22 份文件的回顾性审计找到 13 个明确单位尺寸三元组，其中 12 个被提取且无多余输出。提取规则受到同一队列的启发，因此不能视作留出集语义绑定准确率；产品、特征与坐标系仍需独立验证。',futureTitle:'局限与下一步实验',futureBody:'未来需要独立指定的实例、特征和状态，并以原生约束或语义 PMI 作为留出参考。修复对照应共享首个方案、固定预算和控制器，并加入未披露的检查。旋转、变形、载荷和制造需要新的状态模型与检查。'},
ja:{guideTitle:'全体形状から要件ごとの証拠へ',guideIntro:'定義、制御実験、結果の適用範囲を順に説明します。各項目を開いて詳細をご覧ください。',contribTitle:'論文の貢献は？',contribBody:'宣言された要件を対象、座標系、単位、状態、境界に結び付け、両版の測定値と利用可能性を記録します。対応付け自体は要件 ID による通常の結合です。貢献は明示的契約、可用性の意味付け、再実行可能な記録にあります。',relatedTitle:'既存研究との関係は？',relatedBody:'要件検査、形状保持、修復フィードバックは既存の機能です。Hard-CAD は要件の状態遷移と全体の材料変化を併記します。外部検査結果を通常結合すると 84 件中 80 件が一致し、4 件の差は合格条件の違いに由来します。',scopeTitle:'研究の範囲と結果の解釈',scopeBody:'結果は対象集団を記述しており、抽出方法と実験条件に沿って解釈します。フィードバック比較は観測結果を示し、寸法抽出と形状の対応付けは別々に評価します。必要な入力が欠けた場合も測定状態を明示します。',joinTitle:'事例記録の読み方',joinBody:'まず cad15 の検査条件で側面穴を探し、変更前後の記録で穴の中の材料体積を比べます。',joinAction:'GitHub で事例を見る ↗',studyTitle:'全体指標が局所の失敗を見逃すとき',studyIntro:'制御された軸とガイドの例で軸位置を動かしてください。断面は模式図、数値は論文の解析式に基づきます。',offsetLabel:'穴軸のずれ e（mm）',play:'▶ アニメーション再生',pause:'Ⅱ 一時停止',schematic:'模式図であり縮尺は異なります。式は接触前（e < 0.15 mm）のみ有効です。',clearanceExplain:'穴半径 5.15 mm、軸半径 5.00 mm。軸のずれに応じて公称隙間は線形に減少します。',nominal:'公称隙間',minimum:'必要な最小隙間',computedIou:'解析 IoU（概算）',pass:'要件を満たす',fail:'要件に違反',clearanceLimit:'公称形状のみ。独立した半径 ±0.01 mm の境界では、e = 0.12 mm の最悪寸法隙間は 0.01 mm。信頼区間ではありません。',proofTitle:'数学的導出を見る',proofBody:'等しい占有体積を V ≈ 91,975.16 mm³、対称差を Δ(e) とすると I(e) = (2V − Δ)/(2V + Δ)。ここで Δ = 2h[πR² − A(R,e)]、A(R,e) = 2R² arccos(e/2R) − (e/2)√(4R² − e²)、h = 20 mm、R = 5.15 mm。導出は非接触域に限られます。',evidenceTitle:'変更前後でどの要件の判定が変わったか',evidenceIntro:'84 件の要件遷移は、適用可能な 38 組の修訂と 25 件の課題から得た対応事例です。独立した 84 の産業機構ではありません。',cc:'空き → 空き',vv:'違反 → 違反',cv:'空き → 違反',vc:'違反 → 空き',chartHelp:'行を選択すると意味を確認できます。数値は要件単位であり、修訂対単位ではありません。',chartNotes:['63 要件は両端点で空いたままです。','19 要件は両端点で違反したままです。','1 要件が空きから違反へ変化しました（cad15）。','1 要件が違反から空きへ変化しました（cad30）。'],protocolTitle:'実験プロトコルと制限',protocolBody:'30 の著者作成課題と 2 つのローカル条件から 60 軌跡を生成。41 対が主要選定基準を満たし、38 対に切除要件が適用されました。41 対中 34 対はコードハッシュが同一、さらに 4 対は体積が不変でした。別のフィードバック実験は集団と予算が異なり、合算できません。',documentBody:'22 文書の事後監査で単位明記の寸法組を 13 件検出し、12 件を余分な出力なく抽出しました。抽出規則に同じ集団を使用しており、未見データでの意味的対応精度ではありません。',futureTitle:'限界と今後の実験',futureBody:'今後は独立指定された実体、特徴、状態を用い、ネイティブ制約や意味 PMI を未使用の参照として検証する必要があります。修復比較では初期案、予算、制御器を揃え、未開示の検査を加えます。回転、変形、荷重、製造には追加モデルが必要です。'},
ko:{guideTitle:'전체 형상에서 요구사항별 증거로',guideIntro:'논문의 정의와 통제 사례, 각 결과의 적용 범위를 살펴봅니다. 항목을 펼쳐 자세히 읽을 수 있습니다.',contribTitle:'논문의 기여는 무엇인가?',contribBody:'선언된 요구사항을 대상, 좌표계, 단위, 상태와 경계에 연결하고 두 버전의 측정값과 가용성을 기록합니다. 짝짓기는 요구사항 ID를 이용한 일반적인 결합입니다. 기여는 명시적 계약, 가용성 의미와 재실행 가능한 기록에 있습니다.',relatedTitle:'기존 연구와의 관계는?',relatedBody:'요구사항 검사, 형상 보존과 수정 피드백은 이미 존재합니다. Hard-CAD는 선언된 요구사항의 변화와 전체 재료 변화를 함께 기록합니다. 외부 검사 결과를 일반적으로 결합하면 84개 중 80개가 일치하며 네 차이는 판정 기준에서 비롯됩니다.',scopeTitle:'연구 범위와 결과 해석',scopeBody:'결과는 연구 대상 코호트를 설명하며 표본과 실험 조건에 맞춰 해석합니다. 피드백 비교는 관찰된 결과를 제시하고 치수 추출과 형상 연결은 별도로 평가합니다. 필수 입력이 없을 때도 측정 가능 상태를 명시합니다.',joinTitle:'사례 기록 읽는 법',joinBody:'cad15의 검사 조건에서 측면 구멍을 찾은 다음, 수정 전후에 구멍 안을 차지한 재료의 부피를 비교하세요.',joinAction:'GitHub에서 사례 보기 ↗',studyTitle:'전체 점수가 국소 실패를 놓칠 때',studyIntro:'통제된 축과 가이드 사례에서 축 위치를 움직여 보세요. 단면은 개략도이며 값은 논문의 해석식으로 계산합니다.',offsetLabel:'구멍 축 편차 e (mm)',play:'▶ 애니메이션 재생',pause:'Ⅱ 일시 정지',schematic:'축척이 다른 개략도입니다. 식은 접촉 전(e < 0.15 mm)에만 유효합니다.',clearanceExplain:'구멍 반지름은 5.15 mm, 축 반지름은 5.00 mm입니다. 축이 멀어질수록 공칭 간극은 선형으로 감소합니다.',nominal:'공칭 간극',minimum:'요구 최소 간극',computedIou:'해석 IoU (근사)',pass:'요구사항 충족',fail:'요구사항 위반',clearanceLimit:'공칭 형상만 표시합니다. 독립적인 반지름 ±0.01 mm 경계에서 e = 0.12 mm의 최악 간극은 0.01 mm이며 신뢰구간이 아닙니다.',proofTitle:'수학적 유도 보기',proofBody:'동일한 점유 체적을 V ≈ 91,975.16 mm³, 대칭차를 Δ(e)라 하면 I(e) = (2V − Δ)/(2V + Δ). Δ = 2h[πR² − A(R,e)], A(R,e) = 2R² arccos(e/2R) − (e/2)√(4R² − e²), h = 20 mm, R = 5.15 mm입니다. 이 유도는 비접촉 구간에 한정됩니다.',evidenceTitle:'수정 후 어떤 요구사항의 판정이 바뀌었나?',evidenceIntro:'84개 요구사항 전이는 적용 가능한 38개 수정 쌍과 25개 과제에서 얻었습니다. 서로 독립인 산업 기구 84개가 아닙니다.',cc:'비어 있음 → 유지',vv:'위반 → 유지',cv:'비어 있음 → 위반',vc:'위반 → 해소',chartHelp:'행을 선택하면 의미를 볼 수 있습니다. 요구사항 단위의 수치이며 수정 쌍 단위의 수치가 아닙니다.',chartNotes:['63개 요구사항은 두 측정 시점 모두 비어 있었습니다.','19개 요구사항은 두 시점 모두 위반 상태였습니다.','1개가 정상에서 위반으로 바뀌었습니다(cad15).','1개가 위반에서 정상으로 바뀌었습니다(cad30).'],protocolTitle:'실험 프로토콜과 한계',protocolBody:'저자가 작성한 30개 과제와 두 로컬 조건에서 60개 경로를 생성했습니다. 41쌍이 주요 적격 기준을 통과했고 38쌍에 절삭 요구사항이 적용됐습니다. 41쌍 중 34쌍은 프로그램 해시가 같았고 4쌍은 체적이 같았습니다. 피드백 실험은 코호트와 예산이 달라 합산할 수 없습니다.',documentBody:'22개 문서의 사후 감사에서 단위가 명시된 치수 13개 중 12개를 불필요한 출력 없이 추출했습니다. 같은 코호트가 추출 규칙에 사용되었으므로 별도 평가 집합의 의미적 연결 정확도가 아닙니다.',futureTitle:'한계와 다음 실험',futureBody:'독립적으로 지정한 개체, 특징과 상태 및 별도 참조로서 원본 제약이나 의미 PMI가 필요합니다. 수정 비교는 최초 제안과 예산, 제어기를 고정하고 비공개 검사를 포함해야 합니다. 회전, 변형, 하중, 제조에는 추가 상태 모델이 필요합니다.'}
};
const baseCopy={
zh:{'title':'Hard-CAD：面向生成式 CAD 几何的契约诊断','subtitle':'cad15 修改后，整体形状与参考模型的重合度略有提高，直径 6 mm 的侧孔却被堵住了。','abstract':'摘要','abs1':'现有 CAD 基准评估几何相似性、要求满足情况和修改保持性。生成模型即使保留大部分材料，也可能错放安装孔、堵塞流道或融合应当分离的部件。整体重叠分数不能说明局部要求是否满足。','abs2':'Hard-CAD 将这些测量放入基于契约的诊断记录：配对两个版本的同一声明要求，将局部变化与全局材料差异关联，保留不可用状态并支持可执行重放。论文分析了两个本地智能体条件下 30 个任务产生的 41 对合格修订。一例中侧孔新增 28.27 mm³ 材料，同时 IoU 上升、总多余材料下降；另一例中空腔清除，但多余材料增加。','paradox':'cad15 修改前后的测量值','paradoxIntro':'前两行比较整个零件与参考模型。后两行分别测量两个切除区域内还剩多少材料。','table':['评估指标','初始候选','修订候选','变化','结论'],'viewer':'交互式三维几何查看器','viewerIntro':'查看论文评估几何导出的展示网格；测量由 B-Rep 实体计算。左键旋转，右键平移，滚轮缩放。','pipeline':'契约式诊断架构','pipelineIntro':'Hard-CAD 将要求评估分为三个阶段：声明契约、通过 B-Rep 几何核运行测量、对结果配对并计算差异。','steps':['契约模式','几何核验证','配对差异'],'stepBodies':['要求使用显式坐标系、单位及禁入或边界几何进行声明。','B-Rep 布尔运算计算几何量；10⁻⁶ mm³ 是切除区域占据的数值检查阈值，不是制造公差；展示网格不参与体积计算。','记录将要求状态变化（通过 → 违反）与总体材料变化并列，区分回归和修复。'],'results':'实证评估','resultsIntro':'论文分析 30 个任务中的 41 对合格修订和 84 条配对切除要求。这些结果只描述该研究队列，不能估计工业实践中的发生率。','quick':'复现与使用','quickIntro':'下方提供项目原版的命令行、Python API 和契约示例。几何运行需要合适的 FreeCAD 环境。','citation':'引用','viewerLabels':['案例：','状态：','初始','修订后','参考','线框','旋转','重置'],'captions':['图 1. Hard-CAD 诊断流程。生成式 CAD 的修订依据正式要求契约进行评估，将同一要求在不同版本间配对，以识别修复、保持或局部回归。','图 2. 执行架构。声明契约记录坐标系、单位和几何区域；FreeCAD / Open CASCADE 几何核计算实体差异，形成诊断记录。']},
ja:{'title':'Hard-CAD：生成 CAD 形状の契約に基づく診断','subtitle':'cad15 の変更後、参照形状との重なりはわずかに増えましたが、直径 6 mm の側面穴は塞がりました。','abstract':'要旨','abs1':'既存の CAD ベンチマークは幾何類似性、要件充足、編集の保持を評価します。生成モデルが大部分の材料を保っていても、穴の位置違い、流路の閉塞、分離すべき部品の融合が起こり得ます。全体の重なりだけでは局所要件の充足は分かりません。','abs2':'Hard-CAD は契約に基づく診断記録として、両版の同一要件を対応付け、局所変化と全体の材料差を結び、測定不能を保持して再実行を支援します。30 課題、2 つのローカル条件から 41 組の適格な修訂を分析しました。一例では側面切除に 28.27 mm³ が加わる一方、IoU は上昇し総余剰材料は減少しました。別例では空洞が開通する一方、余剰材料が増えました。','paradox':'cad15 の変更前後の測定値','paradoxIntro':'最初の 2 行は部品全体と参照形状を比較しています。下の 2 行は、それぞれの切除領域に残った材料の体積です。','table':['評価指標','初期候補','修訂候補','変化','結論'],'viewer':'対話型 3D 形状ビューア','viewerIntro':'論文で評価された形状から作成した表示メッシュを確認できます。測定は B-Rep 実体から計算されます。左ドラッグで回転、右ドラッグで移動、ホイールで拡大します。','pipeline':'契約に基づく診断アーキテクチャ','pipelineIntro':'要件評価を、契約の宣言、B-Rep カーネルによる測定、対応付けと差分の三段階に分けます。','steps':['契約スキーマ','カーネル検証','対応付け差分'],'stepBodies':['座標系、単位、禁止領域や境界形状を明示して要件を宣言します。','B-Rep ブール演算で幾何量を計算します。10⁻⁶ mm³ は切除領域占有の数値検査閾値であり製造公差ではありません。表示メッシュは体積計算に入りません。','要件の遷移（合格 → 違反）を全体の材料変化と併記し、回帰と修復を区別します。'],'results':'実証評価','resultsIntro':'30 課題に由来する 41 組の適格な修訂と 84 件の対応要件を分析します。この結果は当該集団の記述であり、産業界での発生率の推定ではありません。','quick':'再現と使用方法','quickIntro':'以下は元のプロジェクトの CLI、Python API、契約例です。幾何計算には適切な FreeCAD 環境が必要です。','citation':'引用','viewerLabels':['事例：','状態：','初期','修訂後','参照','ワイヤ','回転','リセット'],'captions':['図 1. Hard-CAD の診断フロー。正式な要件契約に基づき、版をまたいで同一要件を対応付け、修復、保持、局所回帰を識別します。','図 2. 実行アーキテクチャ。宣言された契約に座標系、単位、幾何領域を記録し、FreeCAD / Open CASCADE カーネルが実体差分を計算します。']},
ko:{'title':'Hard-CAD: 생성 CAD 형상의 계약 기반 진단','subtitle':'cad15를 수정하자 기준 형상과 겹치는 정도는 조금 높아졌지만 지름 6 mm의 측면 구멍은 막혔습니다.','abstract':'초록','abs1':'기존 CAD 벤치마크는 기하 유사성, 요구사항 충족 및 수정 보존을 평가합니다. 생성 모델이 대부분의 재료를 보존해도 구멍 위치가 틀리거나 유로가 막히고 분리돼야 할 부품이 합쳐질 수 있습니다. 전체 겹침 점수는 국소 요구사항의 충족 여부를 알려주지 않습니다.','abs2':'Hard-CAD는 두 버전의 동일 요구사항을 짝지어 국소 변화와 전체 재료 차이를 연결하고, 측정 불가 상태를 보존하며 재실행을 지원합니다. 두 로컬 조건과 30개 과제에서 얻은 적격 수정 41쌍을 분석했습니다. 한 사례에서는 측면 절삭에 28.27 mm³가 추가되면서도 IoU는 상승하고 총 초과 재료는 감소했습니다. 다른 사례에서는 빈 공간이 열렸지만 초과 재료가 증가했습니다.','paradox':'cad15 수정 전후 측정값','paradoxIntro':'처음 두 행은 부품 전체를 기준 형상과 비교합니다. 마지막 두 행은 각 절삭 영역에 남은 재료의 부피를 보여 줍니다.','table':['평가 지표','초기 후보','수정 후보','변화','결론'],'viewer':'대화형 3D 형상 뷰어','viewerIntro':'논문에서 평가한 형상으로부터 생성된 표시용 메시를 확인합니다. 측정은 B-Rep 솔리드에서 계산합니다. 왼쪽 드래그로 회전, 오른쪽 드래그로 이동, 휠로 확대합니다.','pipeline':'계약 기반 진단 구조','pipelineIntro':'요구사항 평가를 계약 선언, B-Rep 커널 측정, 짝짓기와 차이 계산의 세 단계로 분리합니다.','steps':['계약 스키마','커널 검증','짝지은 차이'],'stepBodies':['좌표계, 단위 및 금지 또는 경계 형상을 명시하여 요구사항을 선언합니다.','B-Rep 불리언 연산으로 기하량을 계산합니다. 10⁻⁶ mm³는 절삭 영역 점유의 수치 검사 기준이며 제조 공차가 아닙니다. 표시 메시는 체적 계산에 포함되지 않습니다.','요구사항 상태 변화(통과 → 위반)를 전체 재료 변화와 함께 기록해 회귀와 수정을 구분합니다.'],'results':'실증 평가','resultsIntro':'30개 과제에서 적격 수정 41쌍과 짝지은 절삭 요구사항 84개를 분석합니다. 이 결과는 해당 코호트를 기술하며 산업 현장의 발생률을 추정하지 않습니다.','quick':'재현과 사용','quickIntro':'아래는 원래 프로젝트의 CLI, Python API 및 계약 예시입니다. 기하 계산에는 적절한 FreeCAD 환경이 필요합니다.','citation':'인용','viewerLabels':['사례:','상태:','초기','수정 후','참조','와이어','회전','초기화'],'captions':['그림 1. Hard-CAD 진단 흐름. 공식 요구사항 계약으로 버전 간 동일 요구사항을 연결해 수정, 유지 및 국소 회귀를 식별합니다.','그림 2. 실행 구조. 계약에 좌표계, 단위와 기하 영역을 기록하고 FreeCAD / Open CASCADE 커널로 솔리드 차이를 계산합니다.']}
};
Object.assign(extra.en,{reproIntro:'Choose a path: open the recorded reports immediately, or use the full evaluator source and a compatible FreeCAD Python interpreter to replay the geometry.',reproReadTitle:'01 / Inspect recorded results',reproReadBody:'A browser is enough to open the bundled cad15 and cad30 reports. These files let you inspect recorded outcomes without recomputing geometry.',reproReplayTitle:'02 / Replay the geometry',reproReplayBody:'The full evaluator source is required: the pinned website repository contains the page and example bundles, but no installable SDK. Obtain an authorized evaluator source checkout or an approved public package before following the steps below.',requirementsTitle:'Environment and installation checklist',requirement1:'Use Python 3.10 or newer for the evaluator and a separate Python environment. The SDK uses the standard library for JSON contracts; YAML contracts additionally require PyYAML ≥ 6, < 7.',requirement2:'Install FreeCAD and identify a Python executable that can import both FreeCAD and Part. The documented development configuration is FreeCAD 1.1.1 with Open CASCADE 7.8.1 on Windows. A regular system Python may not include FreeCAD.',requirement3:'From the evaluator source root, install its local package with python -m pip install ".[yaml]". Replace FREECAD_PYTHON in the example with the actual FreeCAD-capable executable path, quoted if it contains spaces.',requirement4:'Replay into a new output directory. The demo reconstructs and checks recorded cad15/cad30 examples; inspect the generated index.html and result files. A candidate requirement failure is an observed result, not necessarily a failed replay.',requirement5:'For the full CAG test and evidence audits, the source guide additionally lists pytest ≥ 8, jsonschema ≥ 4.18 and PyMuPDF ≥ 1.24. Record Python and package versions; these minimum versions are not a complete locked environment.',promptHint:'Use the Agent prompt tab for an environment-aware, copyable setup request. It asks the agent to identify the source and CAD runtime, use fresh outputs, and report any missing prerequisites.'});
Object.assign(extra.zh,{reproIntro:'选择复现路径：直接查看已有报告，或使用完整评估器源码与兼容的 FreeCAD Python 重新计算几何。',reproReadTitle:'01 / 查看已有结果',reproReadBody:'使用浏览器即可打开随附的 cad15 和 cad30 报告，检查已记录结果，无需重新计算几何。',reproReplayTitle:'02 / 重放几何计算',reproReplayBody:'重放需要完整评估器源码。当前固定的网站仓库包含页面和案例包，但没有可安装的 SDK；请先取得获授权的评估器源码或经过批准的公开包。',requirementsTitle:'依赖环境与安装清单',requirement1:'评估器使用 Python 3.10 或更新版本，并建议建立独立环境。JSON 契约的 SDK 使用 Python 标准库；YAML 契约另外需要 PyYAML ≥ 6、< 7。',requirement2:'安装 FreeCAD，并找到能够同时导入 FreeCAD 和 Part 的 Python 可执行文件。文档记录的开发环境为 Windows 上的 FreeCAD 1.1.1 与 Open CASCADE 7.8.1；普通系统 Python 可能不包含 FreeCAD。',requirement3:'在评估器源码根目录运行 python -m pip install ".[yaml]" 安装本地包。将示例中的 FREECAD_PYTHON 替换成实际可执行文件路径；路径有空格时加引号。',requirement4:'使用新的输出目录重放。演示会重建并检查已有的 cad15/cad30 案例；查看生成的 index.html 和结果文件。候选模型的要求违反是测量结果，不一定表示重放失败。',requirement5:'完整 CAG 测试及证据审计另需 pytest ≥ 8、jsonschema ≥ 4.18、PyMuPDF ≥ 1.24。请记录实际 Python 与依赖版本；这些下限不是完整锁定环境。',promptHint:'切换到 Agent 提示词，一键复制环境部署与复现任务；提示词会要求先核查源码、FreeCAD 运行时和输出目录。'});
Object.assign(extra.ja,{reproIntro:'既存レポートを開く方法と、評価器の全ソースと FreeCAD Python で形状を再計算する方法を選べます。',reproReadTitle:'01 / 記録済み結果を見る',reproReadBody:'付属の cad15 と cad30 のレポートはブラウザで開けます。形状を再計算せず、記録された結果を確認できます。',reproReplayTitle:'02 / 形状計算を再実行',reproReplayBody:'再実行には評価器の全ソースが必要です。固定されたウェブサイトリポジトリにはページと事例が含まれますが、インストール可能な SDK は含まれません。許可されたソースまたは公開パッケージを用意してください。',requirementsTitle:'環境とインストールの確認事項',requirement1:'評価器には Python 3.10 以降と独立した Python 環境を使用します。JSON 契約は標準ライブラリで動作し、YAML 契約には PyYAML ≥ 6、< 7 が必要です。',requirement2:'FreeCAD をインストールし、FreeCAD と Part の両方を import できる Python 実行ファイルを確認します。文書化された開発環境は Windows の FreeCAD 1.1.1 / Open CASCADE 7.8.1 です。',requirement3:'評価器ソースのルートで python -m pip install ".[yaml]" を実行します。FREECAD_PYTHON を実際の実行ファイルのパスに置き換え、空白を含む場合は引用符で囲みます。',requirement4:'新規出力ディレクトリに再実行し、index.html と結果ファイルを確認します。候補モデルの要件違反は測定結果であり、再実行の失敗とは限りません。',requirement5:'CAG の全テストと証拠監査には pytest ≥ 8、jsonschema ≥ 4.18、PyMuPDF ≥ 1.24 が追加で必要です。実際のバージョンを記録してください。これらの下限は完全な固定環境ではありません。',promptHint:'Agent prompt タブから環境確認と再現の依頼をコピーできます。ソース、FreeCAD 実行環境、新規出力先を先に確認します。'});
Object.assign(extra.ko,{reproIntro:'기록된 보고서를 바로 열거나, 전체 평가기 소스와 호환되는 FreeCAD Python으로 형상을 재계산할 수 있습니다.',reproReadTitle:'01 / 기록된 결과 보기',reproReadBody:'동봉된 cad15 및 cad30 보고서는 브라우저로 열어 형상을 다시 계산하지 않고 결과를 확인할 수 있습니다.',reproReplayTitle:'02 / 형상 계산 재실행',reproReplayBody:'재실행에는 전체 평가기 소스가 필요합니다. 고정된 웹사이트 저장소에는 페이지와 사례가 있지만 설치 가능한 SDK는 없습니다. 승인된 평가기 소스나 공개 패키지를 먼저 확보하세요.',requirementsTitle:'환경 및 설치 확인 목록',requirement1:'평가기에는 Python 3.10 이상과 별도 Python 환경을 사용합니다. JSON 계약은 표준 라이브러리를 사용하며 YAML 계약에는 PyYAML ≥ 6, < 7이 추가로 필요합니다.',requirement2:'FreeCAD를 설치하고 FreeCAD와 Part를 모두 import할 수 있는 Python 실행 파일을 찾습니다. 문서화된 개발 환경은 Windows의 FreeCAD 1.1.1 및 Open CASCADE 7.8.1입니다.',requirement3:'평가기 소스 루트에서 python -m pip install ".[yaml]"을 실행합니다. FREECAD_PYTHON을 실제 실행 파일 경로로 바꾸고 공백이 있으면 따옴표로 감쌉니다.',requirement4:'새 출력 디렉터리에서 재실행하고 생성된 index.html과 결과 파일을 확인합니다. 후보의 요구사항 위반은 측정 결과이며 반드시 재실행 실패를 뜻하지 않습니다.',requirement5:'전체 CAG 테스트 및 증거 감사에는 pytest ≥ 8, jsonschema ≥ 4.18, PyMuPDF ≥ 1.24가 추가로 필요합니다. 실제 Python과 패키지 버전을 기록하세요. 최소 버전은 완전히 고정된 환경이 아닙니다.',promptHint:'Agent prompt 탭에서 환경 확인과 재현 요청을 복사할 수 있습니다. 소스, FreeCAD 실행 환경과 새 출력 디렉터리를 먼저 확인합니다.'});
let locale='en', selectedChart=-1, playing=null;
Object.assign(extra.en, {
  landingInspect:'Open 3D Studio →', landingPaper:'Read the paper ↗',
  landingInitial:'Initial · clear · 0.00 mm³', landingRevised:'Revision · violated · 28.27 mm³',
  landingCaption:'Drag across the Ø6 mm side bore to compare.',
  landingStudio:'3D Comparison Studio', landingStudioDesc:'Compare the initial and revised meshes for cad15, cad30 or the pump shaft. Overlay them to see where the shapes differ.',
  landingReplay:'Evidence Replay', landingReplayDesc:'See which void filled in on cad15 and which cleared on cad30. Each record includes the measured volume before and after the edit.',
  landingPump:'Process Pump Demo', landingPumpDesc:'Take the pump apart in the exploded view, or switch to a cutaway to see how the shaft and impeller fit together.',
});
Object.assign(extra.zh, {
  landingInspect:'打开 3D 工作室 →', landingPaper:'阅读论文 ↗',
  landingInitial:'初始 · 畅通 · 0.00 mm³', landingRevised:'修订 · 堵死 · 28.27 mm³',
  landingCaption:'拖动对比 Ø6 mm 侧孔修改前后。',
  landingStudio:'3D 对照', landingStudioDesc:'并排查看 cad15、cad30 或泵轴修改前后的网格，也可以叠加查看形状差异。',
  landingReplay:'证据回放', landingReplayDesc:'查看 cad15 的哪处空腔被堵住，以及 cad30 的哪处空腔恢复畅通。每条记录都列出修改前后的占用体积。',
  landingPump:'流程泵演示', landingPumpDesc:'用爆炸图查看泵的零件，或切到剖视图，看看泵轴与叶轮如何配合。',
});
Object.assign(extra.ja, {
  landingInspect:'3D スタジオを開く →', landingPaper:'論文を読む ↗',
  landingInitial:'初期 · 合格 · 0.00 mm³', landingRevised:'修正後 · 違反 · 28.27 mm³',
  landingCaption:'ドラッグして Ø6 mm 側面穴を比較。',
  landingStudio:'3D 比較', landingStudioDesc:'cad15、cad30、ポンプ軸の変更前後のメッシュを並べて比較できます。重ねると形状の違いがわかります。',
  landingReplay:'証拠の再生', landingReplayDesc:'cad15 で塞がった空洞と cad30 で再び開いた空洞を確認できます。各記録には変更前後の占有体積が載っています。',
  landingPump:'プロセスポンプのデモ', landingPumpDesc:'分解図でポンプの部品を確認できます。断面表示では軸と羽根車の組み合わせが見えます。',
});
Object.assign(extra.ko, {
  landingInspect:'3D 스튜디오 열기 →', landingPaper:'논문 읽기 ↗',
  landingInitial:'초기 · 충족 · 0.00 mm³', landingRevised:'수정 · 위반 · 28.27 mm³',
  landingCaption:'드래그하여 Ø6 mm 측면 구멍 비교.',
  landingStudio:'3D 비교', landingStudioDesc:'cad15, cad30 또는 펌프 축의 수정 전후 메시를 나란히 보거나 겹쳐서 형상 차이를 확인하세요.',
  landingReplay:'증거 재생', landingReplayDesc:'cad15에서 막힌 공간과 cad30에서 다시 열린 공간을 확인하세요. 각 기록에는 수정 전후에 재료가 차지한 부피가 나옵니다.',
  landingPump:'프로세스 펌프 데모', landingPumpDesc:'분해도에서 펌프 부품을 살펴보세요. 단면도에서는 축과 임펠러가 어떻게 맞물리는지 볼 수 있습니다.',
});
Object.assign(baseCopy.zh, {subtitle:'整体 IoU 上升，多余材料下降——但直径 6 mm 的侧向通孔却被实体堵死了。'});
Object.assign(baseCopy.ja, {subtitle:'全体 IoU は上昇し余分な材料も減りましたが、直径 6 mm の側面穴は塞がりました。'});
Object.assign(baseCopy.ko, {subtitle:'전체 IoU는 상승하고 초과 재료는 줄었지만, 지름 6 mm 측면 구멍은 막혔습니다.'});
const fixedTargets={title:'header h1',subtitle:'header h1 + p',abstract:'#abstract h2',abs1:'#abstract p:nth-child(1)',abs2:'#abstract p:nth-child(2)',paradox:'#paradox h2',viewer:'#viewer3d h2',viewerIntro:'#viewer3d > p',pipeline:'#pipeline h2',pipelineIntro:'#pipeline > p:first-of-type',results:'#results h2',resultsIntro:'#results > p:first-of-type',quick:'#quickstart h2',citation:'#citation h2'};
const originals=new Map();
function remember(el){if(!originals.has(el))originals.set(el,el.innerHTML)}
Object.values(fixedTargets).forEach(sel=>{const el=document.querySelector(sel);if(el)remember(el)});
const tableHeads=[...document.querySelectorAll('#paradox th')];tableHeads.forEach(remember);
const stepTitles=[...document.querySelectorAll('#pipeline h3')];stepTitles.forEach(remember);
const stepBodies=stepTitles.map(el=>el.parentElement.querySelector('p'));stepBodies.forEach(remember);
const captions=[document.querySelector('#pipeline > p:nth-of-type(2)')].filter(Boolean);captions.forEach(remember);
function setLocale(lang){locale=lang; document.documentElement.lang=lang==='zh'?'zh-CN':lang; document.querySelectorAll('[data-t]').forEach(el=>{const text=extra[lang][el.dataset.t];if(text)el.textContent=text;}); document.querySelectorAll('[data-th]').forEach(el=>{const html=extra[lang][el.dataset.th];if(html)el.innerHTML=html;});
for(const [key,sel] of Object.entries(fixedTargets)){const el=document.querySelector(sel);if(el)el.innerHTML=lang==='en'?originals.get(el):(baseCopy[lang][key]||originals.get(el));}
for(const [els,key] of [[tableHeads,'table'],[stepTitles,'steps'],[stepBodies,'stepBodies'],[captions,'captions']])els.forEach((el,i)=>el.innerHTML=lang==='en'?originals.get(el):(baseCopy[lang][key][key==='captions'?i+1:i]||originals.get(el)));
const vl=['#btn-s-initial','#btn-s-feedback','#btn-s-reference','#btn-wire span','#btn-autorotate span'];const indexes=[2,3,4,5,6]; vl.forEach((sel,i)=>{const el=document.querySelector(sel);if(!el)return;remember(el);el.textContent=lang==='en'?originals.get(el):baseCopy[lang].viewerLabels[indexes[i]]});
const playBtn=document.querySelector('#play-offset');if(playBtn)playBtn.textContent=playing?extra[lang].pause:extra[lang].play;
const chartNote=document.querySelector('#chart-note');if(selectedChart>=0&&chartNote)chartNote.textContent=extra[lang].chartNotes[selectedChart];updateOffset();}
document.querySelector('#language-select').addEventListener('change',e=>setLocale(e.target.value));
const range=document.querySelector('#offset-range');
function updateOffset(){const e=Number(range.value), R=5.15, h=20, V=91975.16, A=2*R*R*Math.acos(e/(2*R))-(e/2)*Math.sqrt(4*R*R-e*e), delta=2*h*(Math.PI*R*R-A), iou=(2*V-delta)/(2*V+delta), gap=.15-e;
document.querySelector('#offset-value').textContent=e.toFixed(2)+' mm';document.querySelector('#gap-value').textContent=gap.toFixed(2)+' mm';document.querySelector('#iou-value').textContent=iou.toFixed(5);const passed=Math.round(gap*100)>=5;const status=document.querySelector('#gap-status');status.textContent=extra[locale][passed?'pass':'fail'];status.classList.toggle('pass',passed); const x=210+e/.14*10;document.querySelector('#shaft-circle').setAttribute('cx',x);document.querySelector('#shaft-axis').setAttribute('cx',x);}
range.addEventListener('input',()=>updateOffset());
function stopPlaying(){clearInterval(playing);playing=null;document.querySelector('#play-offset').textContent=extra[locale].play;}
document.querySelector('#play-offset').addEventListener('click',()=>{if(playing){stopPlaying();return}range.value='0';updateOffset();document.querySelector('#play-offset').textContent=extra[locale].pause;playing=setInterval(()=>{const next=Math.round(Number(range.value)*100)+1;if(next>14){stopPlaying();return}range.value=(next/100).toFixed(2);updateOffset();},250)});
document.querySelectorAll('[data-chart]').forEach(button=>button.addEventListener('click',()=>{selectedChart=Number(button.dataset.chart);document.querySelectorAll('[data-chart]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));document.querySelector('#chart-note').textContent=extra[locale].chartNotes[selectedChart]}));
setLocale('en');
Object.assign(extra.en,{visualToggle:'Show or hide the interactive animation'});Object.assign(extra.zh,{visualToggle:'展开或隐藏交互动画'});Object.assign(extra.ja,{visualToggle:'インタラクティブなアニメーションを開閉'});Object.assign(extra.ko,{visualToggle:'대화형 애니메이션 펼치기 / 숨기기'});
document.querySelector('.study-disclosure')?.addEventListener('toggle',event=>{if(!event.currentTarget.open && playing)stopPlaying()});
const minor={
zh:{'a[href="#viewer3d"] span':'交互式 3D 视图','a[href="#citation"] span':'引用','a[href="manuscript.pdf"] span':'论文 PDF','#btn-m-cad15':'cad15（切除区回归）','#btn-m-cad30':'cad30（空腔清除）','#btn-m-pump':'pump-shaft（合成泵轴）','#btn-s-reference':'参考','#code-btn-cli':'命令行','#code-btn-python':'Python API','#code-btn-yaml':'契约 YAML','#copy-text':'复制','#bibtex-copy-btn':'复制 BibTeX'},
ja:{'a[href="#viewer3d"] span':'対話型 3D','a[href="#citation"] span':'引用','a[href="manuscript.pdf"] span':'論文 PDF','#btn-m-cad15':'cad15（切除部の回帰）','#btn-m-cad30':'cad30（空洞の開通）','#btn-m-pump':'pump-shaft（ポンプ軸）','#btn-s-reference':'参照','#code-btn-cli':'CLI','#code-btn-python':'Python API','#code-btn-yaml':'契約 YAML','#copy-text':'コピー','#bibtex-copy-btn':'BibTeX をコピー'},
ko:{'a[href="#viewer3d"] span':'대화형 3D','a[href="#citation"] span':'인용','a[href="manuscript.pdf"] span':'논문 PDF','#btn-m-cad15':'cad15 (절삭 회귀)','#btn-m-cad30':'cad30 (공간 확보)','#btn-m-pump':'pump-shaft (펌프 축)','#btn-s-reference':'참조','#code-btn-cli':'CLI','#code-btn-python':'Python API','#code-btn-yaml':'계약 YAML','#copy-text':'복사','#bibtex-copy-btn':'BibTeX 복사'}};
const minorOriginal=new Map();Object.keys(minor.zh).forEach(sel=>{const el=document.querySelector(sel);if(el)minorOriginal.set(sel,el.innerHTML)});
const baseSetLocale=setLocale;setLocale=function(lang){baseSetLocale(lang);const vt=document.querySelector('[data-t="visualToggle"]');if(vt)vt.textContent=extra[lang].visualToggle;for(const [sel,initial] of minorOriginal){const el=document.querySelector(sel);if(el)el.innerHTML=lang==='en'?initial:minor[lang][sel]}};setLocale('en');
const updateWithPlot=updateOffset;updateOffset=function(){updateWithPlot();const e=Number(range.value);const point=document.querySelector('#plot-point');point.setAttribute('cx',38+302*e/.14);point.setAttribute('cy',12+133*e/.15)};updateOffset();
const leafTranslations={
'Language':['语言','言語','언어'],
'Pre-publication manuscript • source and recorded examples':['投稿稿件 · 源码与已记录案例','投稿原稿 · ソースと記録事例','제출 원고 · 소스 및 기록된 사례'],
'Submitted manuscript':['投稿稿件','投稿原稿','제출 원고'],
'Submitted manuscript • research in progress':['投稿稿件 · 研究工作','投稿原稿 · 研究','제출 원고 · 연구'],
'Code & Benchmark':['代码与基准','コードとベンチマーク','코드 및 벤치마크'],
'Total Extra Volume':['总多余材料体积','総余剰体積','총 초과 체적'],
'Overlap increased':['重合度上升','重なりが増加','겹침 증가'],
'Less excess material':['多余材料减少','余剰材料が減少','초과 재료 감소'],
'Still failing':['仍未通过','引き続き違反','여전히 위반'],
'Side bore blocked':['侧孔堵塞','側面穴が閉塞','측면 구멍 막힘'],
'-56.55 mm³ trimmed':['移除 56.55 mm³','56.55 mm³ 除去','56.55 mm³ 제거'],
'−56.55 mm³ trimmed':['移除 56.55 mm³','56.55 mm³ 除去','56.55 mm³ 제거'],
'+28.27 mm³ filled':['填入 28.27 mm³','28.27 mm³ 追加','28.27 mm³ 추가'],
'Case:':['案例：','事例：','사례:'],
'State:':['状态：','状態：','상태:'],
'Reset':['重置','リセット','초기화'],
'Tolerance: 10⁻⁶ mm³':['数值阈值：10⁻⁶ mm³','数値閾値：10⁻⁶ mm³','수치 임계값: 10⁻⁶ mm³'],
'B-Rep Verified':['B-Rep 检查','B-Rep 検査','B-Rep 검사'],
'Table 1. Paired diagnostic measurements for brief':['表 1. 配对诊断测量，任务','表 1. 対応する診断測定、課題','표 1. 짝지은 진단 측정, 과제'],
'. Total extra material decreased by approximately 28.27 mm³ overall, masking that the agent filled an existing valid side cut.':['。总多余材料约减少 28.27 mm³，但修改同时堵塞了原本畅通的侧孔。','。総余剰材料は約 28.27 mm³ 減少した一方、元は空いていた側面切除が塞がれました。','. 총 초과 재료는 약 28.27 mm³ 감소했지만 원래 열린 측면 절삭이 막혔습니다.'],
'Revision cohort.':['修订队列。','修正コホート。','수정 코호트.'],
'Change in global IoU and extra material across 41 revision pairs.':['41 对修订的整体 IoU 与多余材料变化。','41 対の修正における全体 IoU と余分な材料の変化。','수정 41쌍의 전체 IoU 및 초과 재료 변화.'],
'Figure 4. Agent repair trajectories.':['图 4. 智能体修复轨迹。','図 4. エージェント修復軌跡。','그림 4. 에이전트 수정 경로.'],
'The controlled examples demonstrate edits, checks, and replay; feedback comparisons do not establish repair gains.':['受控案例展示修改、检查与重放；反馈比较不能证明修复收益。','制御例は編集、検査、再実行を示します。フィードバック比較は修復効果を立証しません。','통제 사례는 수정, 검사 및 재실행을 보여 주며 피드백 비교는 수정 효과를 입증하지 않습니다.'],
'Manuscript (PDF)':['论文（PDF）','論文（PDF）','논문 (PDF)'],
'Top ↑':['返回顶部 ↑','先頭へ ↑','맨 위로 ↑'],
'← Initial (Side-cut PASS: 0.00 mm³)':['← 初始（侧孔通过：0.00 mm³）','← 初期（側面切除は合格：0.00 mm³）','← 초기 (측면 절삭 통과: 0.00 mm³)'],
'Feedback Revision (Side-cut FAIL: 28.27 mm³) →':['反馈修订（侧孔违反：28.27 mm³）→','修訂後（側面切除は違反：28.27 mm³）→','피드백 수정 (측면 절삭 위반: 28.27 mm³) →'],
'Drag the blue divider to compare geometry directly. Notice how the cylindrical side-cut on the upper right is open on the left, but blocked on the right.':['拖动蓝色分界线比较几何：右上侧圆柱切除区在初始版本中畅通，在修订版本中被堵塞。','青い仕切りをドラッグして比較します。右上の円筒切除は初期版で空き、修訂版では塞がれています。','파란 구분선을 드래그하여 비교하세요. 오른쪽 위 원통 절삭은 초기에는 열려 있고 수정 후 막혀 있습니다.']
};
Object.assign(leafTranslations,{
'Req. 1:':['要求 1：','要件 1：','요구 1:'],
'Req. 2:':['要求 2：','要件 2：','요구 2:'],
'(Side-Cut)':['（侧切除）','（側面切除）','(측면 절삭)'],
'FAIL (38,059 mm³)':['违反（38,059 mm³）','違反（38,059 mm³）','위반 (38,059 mm³)'],
'FAIL (38,003 mm³)':['违反（38,003 mm³）','違反（38,003 mm³）','위반 (38,003 mm³)'],
'PASS (0.00 mm³)':['通过（0.00 mm³）','合格（0.00 mm³）','통과 (0.00 mm³)'],
'FAIL (28.27 mm³)':['违反（28.27 mm³）','違反（28.27 mm³）','위반 (28.27 mm³)'],
'cad15 (Cut Regresses)':['cad15（切除区回归）','cad15（切除部の回帰）','cad15 (절삭 회귀)'],
'cad30 (Void Clears)':['cad30（空腔清除）','cad30（空洞の開通）','cad30 (공간 확보)'],
'SECTION 3':['第 3 节','第 3 節','제3절'],
'SECTION 4':['第 4 节','第 4 節','제4절'],
'SECTION 5':['第 5 节','第 5 節','제5절']
});
const leafOriginals=new Map();const leafWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement && !node.parentElement.closest('script,style,pre,code,svg') && leafTranslations[node.nodeValue.trim()] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;}});while(leafWalker.nextNode()){const node=leafWalker.currentNode;leafOriginals.set(node,node.nodeValue)}
const localeWithMinor=setLocale;setLocale=function(lang){localeWithMinor(lang);for(const [node,value] of leafOriginals){const key=value.trim();const translated=lang==='en'?key:leafTranslations[key][{zh:0,ja:1,ko:2}[lang]];node.nodeValue=value.replace(key,translated)}};setLocale('en');
const overlayI18n={
zh:{'cad15.initial':['初始（通过）','初始候选：侧切区域 part-0-cut-1 畅通，占据体积 0.00 mm³。'],'cad15.feedback':['回归（违反）','修订后 IoU 上升约 0.000126，但侧切区域新增 28.27 mm³ 材料。'],'cad15.reference':['参考','根据声明配方构造的参考几何。'],'cad30.initial':['空腔被占据','初始候选的 part-0-cut-0 区域被约 37.70 mm³ 材料占据。'],'cad30.feedback':['已清除（通过）','修订后空腔清除，但总多余材料增加约 1987.30 mm³。'],'cad30.reference':['参考','根据声明配方构造的参考几何。'],'pump.initial':['合成初始（空洞）','合成泵轴测试件：轴心必保区域存在刻意引入的空洞，违反保留材料要求。'],'pump.feedback':['已修复（通过）','修订后轴心材料完整（shaft-core-required 通过）。'],'pump.reference':['参考','根据泵轴轮廓构造的参考几何。']},
ja:{'cad15.initial':['初期（合格）','初期候補では側面切除 part-0-cut-1 は空いており、占有体積は 0.00 mm³ です。'],'cad15.feedback':['回帰（違反）','修訂後 IoU は約 0.000126 上昇しましたが、側面切除に 28.27 mm³ が加わりました。'],'cad15.reference':['参照','宣言されたレシピから構成した参照形状。'],'cad30.initial':['空洞が占有','初期候補の part-0-cut-0 は約 37.70 mm³ の材料で占有されています。'],'cad30.feedback':['開通（合格）','修訂後に空洞は開通しましたが、総余剰材料は約 1987.30 mm³ 増加しました。'],'cad30.reference':['参照','宣言されたレシピから構成した参照形状。'],'pump.initial':['合成初期（空洞）','合成ポンプ軸：軸心の必須材料領域に意図的な空洞があり違反となります。'],'pump.feedback':['修復済み（合格）','修訂後は軸心材料が復元されています（shaft-core-required 合格）。'],'pump.reference':['参照','ポンプ軸輪郭から構成した参照形状。']},
ko:{'cad15.initial':['초기 (통과)','초기 후보에서 측면 절삭 part-0-cut-1은 비어 있으며 점유 체적은 0.00 mm³입니다.'],'cad15.feedback':['회귀 (위반)','수정 후 IoU는 약 0.000126 상승했지만 측면 절삭에 재료 28.27 mm³가 추가됐습니다.'],'cad15.reference':['참조','선언된 레시피로 구성한 참조 형상입니다.'],'cad30.initial':['공간 점유','초기 후보의 part-0-cut-0은 약 37.70 mm³의 재료로 점유돼 있습니다.'],'cad30.feedback':['해소 (통과)','수정 후 빈 공간이 확보됐지만 총 초과 재료는 약 1987.30 mm³ 증가했습니다.'],'cad30.reference':['참조','선언된 레시피로 구성한 참조 형상입니다.'],'pump.initial':['합성 초기 (공극)','합성 펌프 축: 축 중심 필수 재료 영역에 의도적 공극이 있어 요구사항을 위반합니다.'],'pump.feedback':['복구됨 (통과)','수정 후 축 중심 재료가 복원되었습니다 (shaft-core-required 통과).'],'pump.reference':['참조','펌프 축 윤곽으로 구성한 참조 형상입니다.']}}
const initialOverlayInfo=window.updateOverlayInfo;
if(initialOverlayInfo){window.updateOverlayInfo=function(){initialOverlayInfo();if(locale!=='en'){const entry=overlayI18n[locale][`${selectedModel}.${selectedState}`];if(entry){document.querySelector('#overlay-badge').textContent=entry[0];document.querySelector('#overlay-desc').textContent=entry[1]}}};const localeWithLeaves=setLocale;setLocale=function(lang){localeWithLeaves(lang);if(typeof selectedModel!=='undefined')window.updateOverlayInfo()};}
const agentPrompt = {
zh:`请帮我在本机复现 Hard-CAD 论文中已记录的 cad15 和 cad30 案例。

1. 先检查现有文件和文档，确认当前目录是包含 pyproject.toml 与 hardcad 包的完整评估器源码，还是只有网站与案例包。如果缺少评估器源码，说明如何取得获授权的版本，并在安装前停止。
2. 检查 Python 版本（3.10 或更新），创建隔离环境，从本地源码安装带 YAML 支持的评估器，记录实际 Python 和依赖版本。
3. 找到能够同时导入 FreeCAD 和 Part 的 Python 可执行文件并验证。文档记录的开发环境为 Windows 上的 FreeCAD 1.1.1 / Open CASCADE 7.8.1；如果缺少运行时，请说明缺什么，不要猜测路径。
4. 按文档使用该可执行文件和新的输出目录运行已记录案例的演示，打开生成的 index.html，汇总 cad15/cad30 的测量、状态、输出路径和任何失败。区分候选模型预期的要求违反与重放或环境故障。
5. 引用本地文档，记录运行命令与版本。不使用私有语料或付费模型，不覆盖已有结果；未经我明确指示，不修改评分器、发布或推送。`,
ja:`このコンピューターで、Hard-CAD 論文に記録された cad15 と cad30 の事例を再現してください。

1. ファイルと文書を確認し、pyproject.toml と hardcad パッケージを含む評価器の全ソースか、ウェブサイトと事例だけかを判別してください。全ソースがなければ、許可された入手方法を説明し、インストール前に停止してください。
2. Python 3.10 以降を確認し、分離環境を作成して、ローカルソースから YAML 対応付きで評価器をインストールします。実際の Python と依存関係のバージョンを記録してください。
3. FreeCAD と Part を import できる Python 実行ファイルを探して検証します。文書化された開発環境は Windows の FreeCAD 1.1.1 / Open CASCADE 7.8.1 です。実行環境がなければ不足を報告し、パスを推測しないでください。
4. 文書に従い、新規出力ディレクトリで記録済み事例のデモを実行し、生成された index.html を開きます。cad15 と cad30 の測定、状態、出力先、失敗を要約してください。候補の想定された要件違反と、再実行や環境の失敗を区別してください。
5. ローカル文書を引用し、コマンドとバージョンを記録してください。私有データや有料モデルを使用せず、既存結果を上書きせず、明示的な指示なくスコアラー変更、公開、push を行わないでください。`,
ko:`이 컴퓨터에서 Hard-CAD 논문에 기록된 cad15 및 cad30 사례를 재현해 주세요.

1. 파일과 문서를 확인하여 pyproject.toml과 hardcad 패키지를 포함한 전체 평가기 소스인지, 웹사이트와 사례만 있는지 판별하세요. 전체 소스가 없으면 승인된 소스의 확보 방법을 설명하고 설치 전에 멈추세요.
2. Python 3.10 이상을 확인하고 격리 환경을 만든 후 로컬 소스에서 YAML 지원을 포함해 평가기를 설치하세요. 실제 Python과 의존성 버전을 기록하세요.
3. FreeCAD와 Part를 모두 import할 수 있는 Python 실행 파일을 찾아 검증하세요. 문서화된 개발 환경은 Windows의 FreeCAD 1.1.1 / Open CASCADE 7.8.1입니다. 실행 환경이 없으면 부족한 항목을 보고하고 경로를 추측하지 마세요.
4. 문서에 따라 새 출력 디렉터리에서 기록된 사례 데모를 실행하고 생성된 index.html을 여세요. cad15/cad30 측정값, 상태, 출력 경로와 실패를 요약하세요. 후보의 예상된 요구사항 위반과 재실행 또는 환경 실패를 구분하세요.
5. 로컬 문서를 인용하고 명령과 버전을 기록하세요. 사설 데이터나 유료 모델을 사용하지 말고 기존 결과를 덮어쓰지 마세요. 명시적 지시 없이 스코어러 변경, 공개 또는 push를 하지 마세요.`
};
const promptEnglish=document.querySelector('#code-block-agent').textContent;
const previousLocale=setLocale;setLocale=function(lang){previousLocale(lang);document.querySelector('#code-block-agent').textContent=lang==='en'?promptEnglish:agentPrompt[lang];const label={en:'Agent prompt',zh:'Agent 提示词',ja:'Agent プロンプト',ko:'Agent 프롬프트'};document.querySelector('#code-btn-agent').textContent=label[lang]};setLocale('en');
Object.assign(extra.en,{gaKicker:'SUBMITTED GRAPHICAL ABSTRACT',gaTitle:'The paper at a glance',gaIntro:'The graphical abstract from the submitted manuscript traces the relationship between an explicit requirement, a CAD revision and its paired diagnostic record.',gaCaption:'The submitted graphical abstract. Click to open the figure at full size. The cad15 example is a low-overlap case; the static high-IoU observations are a separate result.',mapTitle:'Where Hard-CAD fits',mapIntro:'A map of complementary ideas, not a ranking: select a research node to see its role and how it relates to the submitted manuscript.',nodeBench:'Geometric and feature evaluation',nodeTests:'Executable requirement tests',nodeCit:'Constraint intent and repair',nodeHard:'Contract + paired evidence + replay',nodeGen:'Local mating interface checks',nodeTrace:'Geometry preservation and repair',nodeFutureTitle:'Future research',nodeFuture:'Binding, history and physical checks',nodeRead:'Explore the method ↓',mapNote:'Connections indicate conceptual relationships described in the paper; they do not imply a historical lineage, direct comparison, or measured superiority.',designTitle:'From an engineering question to a replayable record',designIntro:'Follow the design decisions that make a change interpretable. Each stage adds information needed by the next.',designPlay:'▶ Play the sequence',designPause:'Ⅱ Pause',stage1:'Specify the requirement',stage1s:'source · entity · frame · units · bound',stage2:'Measure the geometry',stage2s:'operator · state · value · status',stage3:'Pair the same requirement',stage3s:'initial → revised · identical contract',stage4:'Explain and replay',stage4s:'local change · global change · hashes',designFoot:'A paired record is a join by requirement identity. Its value comes from explicit inputs, availability semantics and replay—not from a new pairing algorithm.'});
Object.assign(extra.zh,{gaKicker:'最终投稿图形摘要',gaTitle:'一图读懂论文',gaIntro:'投稿图形摘要将明确的设计要求、CAD 修订和配对诊断记录连接起来。',gaCaption:'来自投稿版本的图形摘要。点击查看大图。cad15 属于低重合度案例；静态高 IoU 缺陷是另一项独立结果。',mapTitle:'Hard-CAD 在研究版图中的位置',mapIntro:'这是一张互补研究关系图，而非排名。选择节点，查看其研究方向及与投稿论文的关系。',nodeBench:'几何与特征评估',nodeTests:'可执行要求检查',nodeCit:'约束意图与修复',nodeHard:'契约 + 配对证据 + 重放',nodeGen:'局部装配接口检查',nodeTrace:'几何保持与修复',nodeFutureTitle:'未来研究',nodeFuture:'语义绑定、历史记录与物理检查',nodeRead:'查看方法 ↓',mapNote:'连线表示论文讨论的概念关系，并不表示历史传承、直接对比或已证明的优劣。',designTitle:'从工程问题到可重放的诊断记录',designIntro:'沿着设计过程，逐步查看每项决策如何让修改变得可解释。',designPlay:'▶ 播放过程',designPause:'Ⅱ 暂停',stage1:'定义要求',stage1s:'来源 · 对象 · 坐标系 · 单位 · 边界',stage2:'测量几何',stage2s:'算子 · 状态 · 数值 · 可用性',stage3:'配对同一要求',stage3s:'初始 → 修订 · 相同契约',stage4:'解释并重放',stage4s:'局部变化 · 整体变化 · 哈希',designFoot:'配对记录是按要求标识进行的连接；其价值来自明确输入、可用性语义与重放，而非新的配对算法。'});
Object.assign(extra.ja,{gaKicker:'投稿したグラフィカルアブストラクト',gaTitle:'論文の全体像',gaIntro:'投稿した図は、明示的な要件、CAD 修訂、対応する診断記録の関係を示します。',gaCaption:'投稿版のグラフィカルアブストラクト。クリックで拡大します。cad15 は低 IoU の事例であり、静的な高 IoU 欠陥は別の結果です。',mapTitle:'研究分野における Hard-CAD',mapIntro:'補完的な研究を示す図です。ノードを選ぶと、それぞれの役割と投稿論文との関係を確認できます。',nodeBench:'幾何と特徴の評価',nodeTests:'実行可能な要件検査',nodeCit:'制約意図と修復',nodeHard:'契約・対応証拠・再実行',nodeGen:'局所的な接合面検査',nodeTrace:'形状保持と修復',nodeFutureTitle:'今後の研究',nodeFuture:'意味的対応・履歴・物理検査',nodeRead:'手法を見る ↓',mapNote:'線は論文で説明する概念上の関係を表し、研究の系譜や直接比較、優位性を意味しません。',designTitle:'工学的な問いから再実行可能な記録へ',designIntro:'変更を解釈可能にする設計上の判断を段階的に確認します。',designPlay:'▶ 過程を再生',designPause:'Ⅱ 一時停止',stage1:'要件を定義',stage1s:'出典・対象・座標系・単位・境界',stage2:'形状を測定',stage2s:'演算・状態・値・可用性',stage3:'同一要件を対応付け',stage3s:'初期 → 修訂・同一契約',stage4:'説明と再実行',stage4s:'局所変化・全体変化・ハッシュ',designFoot:'対応記録は要件 ID による結合です。価値は明示的入力、可用性の意味付け、再実行にあります。'});
Object.assign(extra.ko,{gaKicker:'제출한 그래픽 초록',gaTitle:'한눈에 보는 논문',gaIntro:'제출한 그래픽 초록은 명시적 요구사항, CAD 수정과 짝지은 진단 기록의 관계를 보여 줍니다.',gaCaption:'제출본 그래픽 초록입니다. 클릭하면 크게 볼 수 있습니다. cad15는 낮은 중첩 사례이며 정적인 높은 IoU 결함은 별도의 결과입니다.',mapTitle:'연구 지형 속 Hard-CAD',mapIntro:'순위가 아닌 상호 보완적인 연구 지도입니다. 노드를 선택하여 각 연구의 역할과 제출 논문과의 관계를 확인하세요.',nodeBench:'형상 및 특징 평가',nodeTests:'실행 가능한 요구사항 검사',nodeCit:'제약 의도와 수정',nodeHard:'계약 + 쌍별 증거 + 재실행',nodeGen:'국소 접합 인터페이스 검사',nodeTrace:'형상 보존과 수정',nodeFutureTitle:'향후 연구',nodeFuture:'의미 연결, 이력 및 물리 검사',nodeRead:'방법 살펴보기 ↓',mapNote:'연결선은 논문에서 설명한 개념적 관계이며 역사적 계보, 직접 비교 또는 입증된 우월성을 뜻하지 않습니다.',designTitle:'공학적 질문에서 재실행 가능한 기록으로',designIntro:'변화를 해석할 수 있게 만드는 설계 결정을 단계별로 살펴보세요.',designPlay:'▶ 과정 재생',designPause:'Ⅱ 일시 정지',stage1:'요구사항 정의',stage1s:'출처 · 대상 · 좌표계 · 단위 · 경계',stage2:'형상 측정',stage2s:'연산 · 상태 · 값 · 가용성',stage3:'동일 요구사항 연결',stage3s:'초기 → 수정 · 동일 계약',stage4:'설명과 재실행',stage4s:'국소 변화 · 전체 변화 · 해시',designFoot:'쌍별 기록은 요구사항 ID를 이용한 결합입니다. 가치는 명시적 입력, 가용성 의미 및 재실행에 있습니다.'});
Object.assign(extra.en, {
  boreTitle: 'Inside the Ø6 mm side bore',
  boreIntro: 'The bore opens at the side face. In the revision, a 1 mm web covers its entrance.',
  borePart: 'Side bore on the initial part', boreBefore: 'Initial · open', boreAfter: 'Revision · blocked',
  boreNote: 'Both sections cut through the bore axis at y = 0. Dimensions are in mm. The rust-colored hatching marks material inside the required void.',
  boreOriginal: 'View the paper’s graphical abstract'
});
Object.assign(extra.zh, {
  boreTitle: '直径 6 mm 的侧孔里发生了什么？',
  boreIntro: '初始零件的侧孔从端面开口。修订后，孔口多出一层 1 mm 厚的薄壁。',
  borePart: '侧孔在初始零件上的位置', boreBefore: '初始 · 孔口畅通', boreAfter: '修订后 · 孔口封闭',
  boreNote: '两幅剖面均沿孔轴剖切（y = 0），尺寸单位为 mm。铁锈色剖面线标出侵入规定留空区域的材料。',
  boreOriginal: '查看论文图形摘要原图'
});
Object.assign(extra.ja, {
  boreTitle: '直径 6 mm の側面穴の断面',
  boreIntro: '初期形状では穴は側面に開口しています。改訂後は厚さ 1 mm の壁が入口を塞いでいます。',
  borePart: '初期形状の側面穴の位置', boreBefore: '初期 · 開口', boreAfter: '改訂後 · 閉塞',
  boreNote: 'どちらも穴の軸を通る断面（y = 0）です。寸法の単位は mm です。赤褐色のハッチングは、本来空洞であるべき領域に入り込んだ材料を示します。',
  boreOriginal: '論文のグラフィカルアブストラクトを見る'
});
Object.assign(extra.ko, {
  boreTitle: '지름 6 mm 측면 구멍의 단면',
  boreIntro: '초기 형상에는 측면에 구멍이 열려 있습니다. 수정 후에는 두께 1 mm의 벽이 입구를 막습니다.',
  borePart: '초기 부품의 측면 구멍 위치', boreBefore: '초기 · 열림', boreAfter: '수정 후 · 막힘',
  boreNote: '두 단면은 모두 구멍의 중심축을 지나는 y = 0 평면에서 잘랐습니다. 치수 단위는 mm이며 적갈색 빗금은 비어 있어야 할 영역을 채운 재료를 나타냅니다.',
  boreOriginal: '논문의 그래픽 초록 보기'
});
const researchNodes={
bench:{url:'https://arxiv.org/abs/2605.10865',title:'BenchCAD',body:{en:'BenchCAD evaluates programmatic CAD with geometric, feature and edit-related measures. Its reported high-IoU blocked-bore example motivates attention to local requirements; Hard-CAD’s cad15 is a separate low-IoU revision.',zh:'BenchCAD 评估程序化 CAD 的几何、特征和修改表现；其高 IoU 通孔堵塞案例提示需要关注局部要求。Hard-CAD 的 cad15 是另一个低 IoU 修订案例。',ja:'BenchCAD はプログラム CAD の幾何、特徴、編集を評価します。高 IoU でも貫通穴が塞がる事例は局所要件への着目を促します。Hard-CAD の cad15 は別の低 IoU 修訂です。',ko:'BenchCAD는 프로그램 CAD의 형상, 특징 및 편집을 평가합니다. 높은 IoU에서도 관통 구멍이 막힌 사례는 국소 요구사항의 중요성을 보여 줍니다. Hard-CAD의 cad15는 별도의 낮은 IoU 수정 사례입니다.'}},
tests:{url:'https://arxiv.org/abs/2605.07807',title:'CADTests',body:{en:'CADTests provides executable, prompt-specific geometry and topology tests and uses test feedback for generation. Hard-CAD’s external transfer study uses native tests under a separate fixed-budget protocol.',zh:'CADTests 提供针对提示的可执行几何和拓扑测试，并利用测试反馈辅助生成。Hard-CAD 的外部迁移实验在独立的固定预算协议下使用其原生测试。',ja:'CADTests はプロンプトに対応した実行可能な幾何・位相テストと生成へのフィードバックを提供します。Hard-CAD の外部転移実験は別の固定予算条件でそのテストを使用します。',ko:'CADTests는 프롬프트별 실행 가능한 형상 및 위상 검사와 생성 피드백을 제공합니다. Hard-CAD의 외부 전이 실험은 별도의 고정 예산 프로토콜에서 원래 검사를 사용합니다.'}},
cit:{url:'https://arxiv.org/abs/2609.07434',title:'CIT-CAD',body:{en:'CIT-CAD organizes inferred design intent as a constraint tree and checks repairs against constraints. Hard-CAD focuses on declared operands and requirement-wise paired records under fixed checking conditions.',zh:'CIT-CAD 将推断的设计意图组织为约束树，并检查修复对约束的保持。Hard-CAD 则关注已声明的检查对象，以及固定条件下逐项配对的诊断记录。',ja:'CIT-CAD は推定した設計意図を制約ツリーとして構成し、修復後の制約を検査します。Hard-CAD は宣言された対象と固定条件下の要件別対応記録に焦点を当てます。',ko:'CIT-CAD는 추론된 설계 의도를 제약 트리로 구성하고 수정 후 제약을 검사합니다. Hard-CAD는 선언된 대상과 고정 조건에서 요구사항별 쌍 기록에 초점을 둡니다.'}},
gen:{url:'https://github.com/huggingface/cadgenbench/blob/33304cf771fc5639144b1df9611e347251052cf8/docs/metrics/interface_match.md',title:'CADGenBench',body:{en:'CADGenBench measures mating interfaces using declared keep-in and keep-out geometry. The paper compares its fixed-pose component with empty-region occupancy: 80/84 paired labels agree, with four differences arising from acceptance criteria.',zh:'CADGenBench 使用声明的保留和禁入区域评估装配接口。论文比较其固定姿态组件与空区占据检查：84 条配对标签有 80 条一致，四处差异来自验收条件。',ja:'CADGenBench は保持・禁止領域を使って接合面を評価します。論文では固定姿勢コンポーネントと空領域占有を比較し、84 件中 80 件が一致、4 件は合格基準の違いでした。',ko:'CADGenBench는 지정된 유지·금지 영역으로 접합 인터페이스를 평가합니다. 논문의 고정 자세 구성 요소 비교에서 84개 중 80개 전이 라벨이 일치했고 네 차이는 판정 기준에서 발생했습니다.'}},
trace:{url:'https://arxiv.org/abs/2608.03062',title:'TraceCAD',body:{en:'TraceCAD combines repair memory, localized search and paired preservation measures. Hard-CAD applies a fixed-frame volume analogue as a comparison and retains the identity of the declared region whose state changed.',zh:'TraceCAD 结合修复记忆、局部搜索和配对几何保持指标。Hard-CAD 使用固定坐标系的体积类比作为比较，并保留发生状态变化的声明区域标识。',ja:'TraceCAD は修復メモリ、局所探索、対応する形状保持指標を組み合わせます。Hard-CAD は固定座標の体積類似指標を比較に用い、状態が変化した宣言領域の ID を保持します。',ko:'TraceCAD는 수정 메모리, 국소 탐색과 쌍별 형상 보존 지표를 결합합니다. Hard-CAD는 고정 좌표 체적 유사 지표를 비교에 사용하고 상태가 바뀐 선언 영역의 식별자를 보존합니다.'}},
hard:{url:'#pipeline',title:'Hard-CAD',body:{en:'A contract binds requirement identity to operands, frame, units, state and bound. Paired measurements retain unavailable states and local/global changes, then bind the record to executable replay.',zh:'契约将要求标识与对象、坐标系、单位、状态和边界绑定。配对测量保留不可用状态以及局部、全局变化，并将记录连接到可执行重放。',ja:'契約は要件 ID を対象、座標系、単位、状態、境界に結び付けます。対応測定は測定不能状態と局所・全体の変化を保持し、再実行につなげます。',ko:'계약은 요구사항 식별자를 대상, 좌표계, 단위, 상태 및 경계에 연결합니다. 쌍별 측정은 측정 불가 상태와 국소·전체 변화를 보존하고 실행 재현에 연결합니다.'}},
future:{url:'#futureTitleAnchor',title:'Future research',body:{en:'The manuscript proposes independently specified entity and feature references, matched repair studies with withheld checks, and richer state models for rotation, deformation, loads and manufacturing.',zh:'论文提出使用独立指定的实体与特征参考，开展包含未披露检查的匹配修复实验，并为旋转、变形、载荷和制造建立更丰富的状态模型。',ja:'論文は独立に指定された実体・特徴の参照、未開示検査を含む対応修復実験、回転・変形・荷重・製造の状態モデルを次の課題として挙げています。',ko:'논문은 독립적으로 지정된 개체·특징 참조, 비공개 검사를 포함한 대응 수정 실험, 회전·변형·하중·제조를 위한 확장된 상태 모델을 제안합니다.'}}
};
researchNodes.future.url='#evidence-explorer';
const designDescriptions={
en:['A requirement ID and declared entities, frame, units, state or path, operator and bound define what can be checked.','Use established Boolean, distance or prescribed-motion operations with valid operands. Store the value, unit and whether the measurement is available.','Join the same requirement across initial and revised artifacts under fixed checking conditions; duplicate IDs and changed contract hashes are rejected.','Show the local transition beside global extra and missing material; bind inputs and configuration to hashes so the checks can be replayed.'],
zh:['要求标识以及声明的对象、坐标系、单位、状态或路径、算子和边界，共同定义可检查的内容。','在有效输入上使用既有的布尔、距离或指定运动检查，记录数值、单位和测量是否可用。','在固定检查条件下连接初始与修订中的同一要求；重复标识和变更过的契约哈希会被拒绝。','将局部状态变化与全局多余及缺失材料并列，并以哈希绑定输入和配置，支持重新执行检查。'],
ja:['要件 ID、宣言された対象、座標系、単位、状態や経路、演算、境界により検査内容を定義します。','有効な入力に既存のブール、距離、指定運動の演算を適用し、値、単位、測定可能性を保存します。','固定された検査条件下で初期版と修訂版の同一要件を結合し、重複 ID や変更された契約ハッシュを拒否します。','局所状態の変化と全体の余剰・欠落材料を併記し、入力と設定をハッシュに結び付けて再実行します。'],
ko:['요구사항 ID와 선언된 대상, 좌표계, 단위, 상태 또는 경로, 연산 및 경계가 검사 대상을 정의합니다.','유효한 입력에 기존 불리언, 거리 또는 지정 운동 연산을 적용하고 값, 단위 및 측정 가능 상태를 기록합니다.','고정된 검사 조건에서 초기와 수정 버전의 동일 요구사항을 결합하고 중복 ID와 변경된 계약 해시를 거부합니다.','국소 상태 변화와 전체 초과·누락 재료를 함께 표시하고 입력과 설정을 해시에 연결해 재실행합니다.']};
const sourceLabels={en:'Read original source ↗',zh:'阅读原始文献 ↗',ja:'原典を読む ↗',ko:'원문 보기 ↗'};
let activeResearch='hard',activeStage=0,designTimer=null;
function showResearch(key){const titleEl=document.querySelector('#node-title');if(!titleEl)return;activeResearch=key;const data=researchNodes[key];document.querySelectorAll('[data-node]').forEach(button=>{const active=button.dataset.node===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});titleEl.textContent=key==='future'?extra[locale].nodeFutureTitle:data.title;document.querySelector('#node-description').textContent=data.body[locale];const link=document.querySelector('#node-source');link.href=data.url;link.textContent=key==='hard'?extra[locale].nodeRead:key==='future'?extra[locale].futureTitle:sourceLabels[locale];if(data.url.startsWith('https:')){link.target='_blank';link.rel='noopener noreferrer'}else{link.removeAttribute('target');link.removeAttribute('rel')}}
function showDesign(index){const screen=document.querySelector('.design-screen');if(!screen)return;activeStage=index;document.querySelectorAll('[data-stage]').forEach(button=>{const active=Number(button.dataset.stage)===index;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});screen.dataset.step=index;document.querySelector('#design-count').textContent=`0${index+1} / 04`;document.querySelector('#design-stage-title').textContent=extra[locale][`stage${index+1}`];document.querySelector('#design-stage-description').textContent=designDescriptions[locale][index];document.querySelector('#screen-label').textContent=['q · contract','q · measurement','q · v₀ → v₁','q · replay'][index]}
function stopDesign(){clearInterval(designTimer);designTimer=null;const btn=document.querySelector('#design-play');if(btn)btn.textContent=extra[locale].designPlay}
document.querySelectorAll('[data-node]').forEach(button=>button.addEventListener('click',()=>showResearch(button.dataset.node)));
document.querySelectorAll('[data-stage]').forEach(button=>button.addEventListener('click',()=>{stopDesign();showDesign(Number(button.dataset.stage))}));
document.querySelector('#design-play')?.addEventListener('click',()=>{if(designTimer){stopDesign();return}showDesign(0);document.querySelector('#design-play').textContent=extra[locale].designPause;designTimer=setInterval(()=>{if(activeStage===3){stopDesign();return}showDesign(activeStage+1)},2200)});
const beforeResearchLocale=setLocale;setLocale=function(lang){beforeResearchLocale(lang);if(document.querySelector('#node-title'))showResearch(activeResearch);if(document.querySelector('.design-screen'))showDesign(activeStage);const playBtn=document.querySelector('#design-play');if(playBtn)playBtn.textContent=designTimer?extra[lang].designPause:extra[lang].designPlay};setLocale('en');
Object.assign(extra.en,{mapTitle:'Related work & positioning',mapIntro:'Complementary benchmarks and verification frameworks discussed in the manuscript, alongside how Hard-CAD structures requirement-level paired records.',atlasMap:'Research map',atlasDesign:'Design path',atlasEvidence:'Evidence',atlasContext:'RESEARCH CONTEXT',atlasContribution:'THIS MANUSCRIPT',atlasSelected:'SELECTED RESEARCH',atlasContextTag:'CONTEXT',atlasRelation:'ROLE & RELATIONSHIP',atlasImageCaption:'Hard-CAD submitted manuscript figure · shared context, not a figure from the selected paper',atlasSourceHint:'Read the original source or explore the method',atlasFutureIntro:'Open questions from the manuscript',atlasFuture1:'Independent semantic binding',atlasFuture2:'Controlled repair studies',atlasFuture3:'Richer physical models',storyboardCaption:'Illustration follows the recorded cad15 side-cut; its initial overall IoU is low. Display images do not perform the geometry calculation.',storyInitial:'v₀ / INITIAL',storyRevised:'v₁ / REVISION',storyTransition:'CLEAR → VIOLATED'});
Object.assign(extra.zh,{mapTitle:'研究理念地图',mapIntro:'探索相关工作、Hard-CAD 的设计，以及连接两者的证据。',atlasMap:'研究地图',atlasDesign:'设计路径',atlasEvidence:'研究证据',atlasContext:'相关研究',atlasContribution:'本投稿论文',atlasSelected:'当前选择',atlasContextTag:'研究语境',atlasRelation:'研究作用与关系',atlasImageCaption:'Hard-CAD 投稿论文图件 · 用于说明共同语境，并非所选文献的插图',atlasSourceHint:'阅读原始文献或查看方法',atlasFutureIntro:'论文提出的开放问题',atlasFuture1:'独立的语义绑定',atlasFuture2:'受控修复实验',atlasFuture3:'更丰富的物理模型',storyboardCaption:'示意对应记录在案的 cad15 侧切区域；其初始整体 IoU 较低。显示图像不参与几何计算。',storyInitial:'v₀ / 初始',storyRevised:'v₁ / 修订',storyTransition:'畅通 → 违反'});
Object.assign(extra.ja,{mapTitle:'研究のアイデアマップ',mapIntro:'関連研究、Hard-CAD の設計、両者をつなぐ証拠をたどります。',atlasMap:'研究マップ',atlasDesign:'設計の流れ',atlasEvidence:'研究の証拠',atlasContext:'関連研究',atlasContribution:'本投稿論文',atlasSelected:'選択中の研究',atlasContextTag:'研究の文脈',atlasRelation:'役割と関係',atlasImageCaption:'Hard-CAD 投稿論文の図 · 共通の文脈を示すもので、選択した論文の図ではありません',atlasSourceHint:'原典または手法を確認',atlasFutureIntro:'論文が示す今後の課題',atlasFuture1:'独立した意味的対応',atlasFuture2:'統制された修復実験',atlasFuture3:'より豊かな物理モデル',storyboardCaption:'記録された cad15 の側面切除を示します。初期の全体 IoU は低く、表示画像は幾何計算には使用されません。',storyInitial:'v₀ / 初期',storyRevised:'v₁ / 修訂',storyTransition:'空き → 違反'});
Object.assign(extra.ko,{mapTitle:'연구 아이디어 지도',mapIntro:'관련 연구, Hard-CAD 설계와 이들을 연결하는 증거를 살펴봅니다.',atlasMap:'연구 지도',atlasDesign:'설계 경로',atlasEvidence:'연구 증거',atlasContext:'관련 연구',atlasContribution:'이 제출 논문',atlasSelected:'선택한 연구',atlasContextTag:'연구 맥락',atlasRelation:'역할과 관계',atlasImageCaption:'Hard-CAD 제출 논문의 그림 · 공통 맥락을 위한 것으로 선택된 논문의 그림이 아닙니다',atlasSourceHint:'원문 또는 방법 살펴보기',atlasFutureIntro:'논문에서 제시한 열린 질문',atlasFuture1:'독립적 의미 연결',atlasFuture2:'통제된 수정 실험',atlasFuture3:'확장된 물리 모델',storyboardCaption:'기록된 cad15 측면 절삭을 나타냅니다. 초기 전체 IoU는 낮으며 표시 이미지는 형상 계산에 사용되지 않습니다.',storyInitial:'v₀ / 초기',storyRevised:'v₁ / 수정',storyTransition:'비어 있음 → 위반'});
const showResearchBeforeAtlas=showResearch;showResearch=function(key){showResearchBeforeAtlas(key);const c=document.querySelector('.atlas-canvas');if(c)c.dataset.selected=key;};
setLocale(locale);
Object.assign(extra.en,{metricScroll:'Scroll sideways to see all columns →'});
Object.assign(extra.zh,{metricScroll:'左右滑动查看全部列 →'});
Object.assign(extra.ja,{metricScroll:'横にスクロールして全列を表示 →'});
Object.assign(extra.ko,{metricScroll:'좌우로 스크롤하여 모든 열 보기 →'});

// Complete 4-language coverage for homepage sections, tables, cutaways, and conference assets
Object.assign(extra.en,{
  navOverview:'Overview', navStudio:'3D Studio',
  proofIou:'Δ Global IoU', proofExtra:'Δ Extra material', proofBore:'Side bore void', proofBoreVal:'0 → 28.27 mm³ · FAIL',
  heroSlides:'Talk Slides (PDF) ↗', heroPoster:'A0 Poster (PDF) ↗',
  presetInitial:'Initial', presetSplit:'Split', presetRevision:'Revision',
  paradoxLead:'The section cuts through the Ø6 mm bore axis at y = 0 show a 1 mm web covering the entrance in the revision. The table contrasts whole-part overlap against each declared keep-out cut.',
  boreBefore:'Initial · open bore (y = 0)', boreAfter:'Revision · 1 mm web (y = 0)',
  boreBeforeVal:'0.00 mm³ · PASS', boreAfterVal:'28.27 mm³ · FAIL',
  boreOriginal:'Graphical abstract ↗',
  viewerRegion:'Region', viewerOpenStudio:'Open 3D Studio ↗',
  studyCutawayCap:'Half-sectioned steel guide bushing <span class="whitespace-nowrap">(R<sub>b</sub> = 5.15 mm)</span> and copper shaft <span class="whitespace-nowrap">(R<sub>s</sub> = 5.00 mm)</span> at offset <span class="whitespace-nowrap">e = 0.12 mm</span>.',
  fig2Cap:'<strong class="text-zinc-900">Figure 2. Execution architecture.</strong> Requirements share a canonical identity (<span class="font-mono">q</span>) gated on identical contract, reference, scope, and checker bindings before pairing B-Rep endpoints into deterministic verdicts (<span class="font-mono">REGRESSION</span> / <span class="font-mono">REPAIR</span> / <span class="font-mono">UNCHANGED</span> / <span class="font-mono">UNAVAILABLE</span>, preserving <span class="font-mono">null ≠ 0</span>).',
  origFigLink:'Original manuscript figure ↗',
  historyTitle:'Intent over modeling history',
  historyDesc:'Two different CAD feature trees reach the same open bore; contracts evaluate the declared void, not a single construction script.',
  historyStep1:'Pocket a sketch', historyOr:'or', historyStep2:'Subtract a cylinder', historyStep3:'Shared open bore',
  fig3Cap:'<strong class="text-zinc-900">Figure 3. Revision cohort.</strong> Change in global IoU and extra material across 41 eligible revision pairs (38 remain at the origin; <span class="font-mono">cad15</span> improves global IoU while blocking its side bore, whereas <span class="font-mono">cad30</span> clears its void while adding +1,987 mm³ extra material).',
  transUnchanged:'unchanged', transCad15:'cad15 regression', transCad30:'cad30 repair',
  decodingTitle:'Decoding-sensitivity replay controls (169 / 169 local verdicts)',
  decodingBody:'Replaying 30 saved template answers across 77 applicable endpoints against identical archived B-Rep geometry separates parser failures from geometric defects. Eight saved answers included an outer markdown fence; stripping that fence recovered all 20 missing cuts and replayed <strong>169 / 169</strong> local verdicts.',
  decCol1:'Decoder condition', decCol2:'Cuts recovered', decCol3:'Local verdicts replayed',
  decRow1:'Strict JSON', decRow2:'Outer fence stripped',
  repATitle:'Guide / shaft clearance', repBTitle:'Shaft / cover installation', repCTitle:'Carriage / stop travel',
  repEdit:'Edit', repClearance:'Clearance', repReq:'Requirement', repSwept:'Swept conflict', repThresh:'Check threshold', repTravel:'Working travel',
  repAEdit:'Bore x: 0.12 → 0.03 mm', repBEdit:'Cover first → Shaft first', repCEdit:'Stop x: 26 → 28 mm',
  repAPass:'≥ 0.05 mm · PASS', repBPass:'≤ 10⁻⁵ mm³ · PASS', repCPass:'≥ 18 mm · PASS',
  fig4Cap:'<strong class="text-zinc-900">Figure 4. Executed edits and requirement-bound measurements.</strong> Controlled examples demonstrate edits, B-Rep checks, and replay across clearance, insertion order, and linear travel; numerical check thresholds (10⁻⁵ mm³) are not manufacturing tolerances, and feedback comparisons do not establish repair gains.',
  relColWork:'Work', relColFocus:'Primary focus', relColRelation:'Relationship to Hard-CAD',
  relBenchFocus:'Geometric, feature & edit evaluation',
  relBenchRel:'Its high-IoU blocked-bore observation motivates local checks; Hard-CAD’s <code class="text-xs">cad15</code> is a separate low-IoU revision pair.',
  relTestsFocus:'Executable geometry & topology tests',
  relTestsRel:'Provides prompt-specific executable checks and test feedback; Hard-CAD runs an external transfer audit under a separate fixed budget.',
  relCitFocus:'Constraint-intent trees & repair',
  relCitRel:'Organizes inferred design intent into constraint trees; Hard-CAD binds declared operands and frames under fixed checking conditions.',
  relGenFocus:'Local mating interface checks',
  relGenRel:'Measures keep-in / keep-out interfaces; joining its fixed-pose checker reproduces 80/84 paired labels (4 differences reflect acceptance bounds).',
  relTraceFocus:'Edit preservation & repair memory',
  relTraceRel:'Pairs geometry-preservation measures with localized repair search; Hard-CAD retains requirement identity and availability per revision pair.',
  relThisPaper:'This manuscript',
  relHardFocus:'Declarative contract + paired record + replay',
  relHardRel:'Binds requirement ID, operands, frame, units, state/path, and bound into a hashed diagnostic record linking local transitions to global deltas.',
  ifaceVoidTitle:'Hard-CAD · declared void (80/84 agree)',
  ifaceVoidDesc:'Measures material occupying the declared empty opening. Both checkers agree on 80 of 84 paired requirement transitions.',
  ifaceRimTitle:'CADGenBench · interface rim (4/84 differ)',
  ifaceRimDesc:'Also requires intact material around the rim. In 4 cases, an open void clears Hard-CAD’s keep-out check while failing the rim criterion.',
  atlasFuture1Desc:'Ground entity, feature, and coordinate references against native CAD constraints or semantic PMI (distinguishing face A from face B).',
  atlasFuture2Desc:'Share initial proposals, fix budgets and controllers, and include withheld checks to measure true repair gains.',
  atlasFuture3Desc:'Extend static and rigid-sweep checks to rotational hinge arcs, structural deformation, loads, and manufacturing tolerances.',
  mapNote:'Relationships reflect conceptual positioning in the manuscript and do not imply a direct ranking or measured superiority.',
  inspectLink:'3D comparison studio ↗', replayLink:'Interactive evidence replay ↗', pumpDemoLink:'Process pump demo ↗',
  cad15ReportLink:'cad15 report ↗', cad30ReportLink:'cad30 report ↗',
  slidesChip:'Talk slides (PDF) ↗', posterChip:'A0 poster (PDF) ↗',
  footerSlides:'Slides (PDF)', footerPoster:'A0 Poster'
});

Object.assign(extra.zh,{
  navOverview:'概览', navStudio:'3D 工作室',
  proofIou:'Δ 整体 IoU', proofExtra:'Δ 多余材料', proofBore:'侧孔留空区域', proofBoreVal:'0 → 28.27 mm³ · 违反',
  heroSlides:'演讲幻灯片 (PDF) ↗', heroPoster:'A0 学术海报 (PDF) ↗',
  presetInitial:'初始', presetSplit:'分屏对比', presetRevision:'修订',
  paradoxLead:'沿 Ø6 mm 侧孔中心轴（y = 0）剖切可见，修订后孔口多出一层 1 mm 厚的薄壁。下表将整体重合度指标与两条声明的禁入切除要求并列对比。',
  boreBefore:'初始 · 孔口畅通（y = 0）', boreAfter:'修订 · 1 mm 薄壁封堵（y = 0）',
  boreBeforeVal:'0.00 mm³ · 通过', boreAfterVal:'28.27 mm³ · 违反',
  boreOriginal:'查看图形摘要 ↗',
  viewerRegion:'检查区域', viewerOpenStudio:'打开 3D 工作室 ↗',
  studyCutawayCap:'半剖钢制导套 <span class="whitespace-nowrap">(R<sub>b</sub> = 5.15 mm)</span> 与铜制转轴 <span class="whitespace-nowrap">(R<sub>s</sub> = 5.00 mm)</span>，轴线偏心距 <span class="whitespace-nowrap">e = 0.12 mm</span>。',
  fig2Cap:'<strong class="text-zinc-900">图 2. 执行架构。</strong>各项要求共享规范标识（<span class="font-mono">q</span>），先校验契约、参考、作用域与检查器绑定一致，再将两个版本的 B-Rep 端点配对为确定性判定（<span class="font-mono">REGRESSION</span> / <span class="font-mono">REPAIR</span> / <span class="font-mono">UNCHANGED</span> / <span class="font-mono">UNAVAILABLE</span>，严格区分 <span class="font-mono">null ≠ 0</span>）。',
  origFigLink:'查看论文原图 ↗',
  historyTitle:'关注设计意图，而非单一建模历史',
  historyDesc:'两条不同的 CAD 特征树都能得到同一个通孔；契约直接验证声明的留空区域，而不绑定特定建模脚本。',
  historyStep1:'草图拉伸切除', historyOr:'或', historyStep2:'布尔减去圆柱', historyStep3:'等价的通孔结果',
  fig3Cap:'<strong class="text-zinc-900">图 3. 修订队列分布。</strong>41 对合格修订的整体 IoU 与多余材料变化（38 对位于原点；<span class="font-mono">cad15</span> 整体 IoU 上升但侧孔被堵，而 <span class="font-mono">cad30</span> 清除了空腔但增加了 +1,987 mm³ 多余材料）。',
  transUnchanged:'保持不变', transCad15:'cad15 回归', transCad30:'cad30 修复',
  decodingTitle:'输出解码敏感性重放对照（169 / 169 条局部判定）',
  decodingBody:'在同一批归档 B-Rep 几何上重放 30 份已保存模板回答（覆盖 77 个适用端点），可将解析失败与几何缺陷分离开来。其中 8 份回答包含外层 Markdown 代码块围栏；剥离围栏后恢复了全部 20 处缺失切除，并完整重放 <strong>169 / 169</strong> 条局部判定。',
  decCol1:'解码器条件', decCol2:'恢复的切除项', decCol3:'重放的局部判定',
  decRow1:'严格 JSON 解析', decRow2:'剥离外层代码围栏',
  repATitle:'导套 / 轴间隙', repBTitle:'轴 / 盖板装配顺序', repCTitle:'滑块 / 限位行程',
  repEdit:'修改', repClearance:'径向间隙', repReq:'要求阈值', repSwept:'扫掠干涉', repThresh:'数值阈值', repTravel:'有效行程',
  repAEdit:'孔心 x：0.12 → 0.03 mm', repBEdit:'先装盖板 → 先插入轴', repCEdit:'限位 x：26 → 28 mm',
  repAPass:'≥ 0.05 mm · 通过', repBPass:'≤ 10⁻⁵ mm³ · 通过', repCPass:'≥ 18 mm · 通过',
  fig4Cap:'<strong class="text-zinc-900">图 4. 已执行修改与要求绑定测量。</strong>受控案例展示间隙、插入顺序与直线行程上的修改、B-Rep 检查与重放；数值检查阈值（10⁻⁵ mm³）并非制造公差，且反馈对照不构成修复收益证明。',
  relColWork:'相关工作', relColFocus:'核心关注点', relColRelation:'与 Hard-CAD 的关系',
  relBenchFocus:'几何、特征与修改评估',
  relBenchRel:'其高 IoU 通孔堵塞现象启发了对局部要求的关注；Hard-CAD 的 <code class="text-xs">cad15</code> 属于独立的低 IoU 修订对。',
  relTestsFocus:'可执行几何与拓扑测试',
  relTestsRel:'提供面向提示词的可执行检查与测试反馈；Hard-CAD 在独立的固定预算协议下运行外部迁移审计。',
  relCitFocus:'约束意图树与修复',
  relCitRel:'将推断的设计意图组织为约束树；Hard-CAD 则在固定检查条件下绑定显式声明的对象与坐标系。',
  relGenFocus:'局部配合接口检查',
  relGenRel:'测量保留/禁入配合接口；对其固定姿态检查器输出做配对连接可复现 80/84 条标签（4 处差异来自验收边界）。',
  relTraceFocus:'修改保持与修复记忆',
  relTraceRel:'将几何保持度量与局部修复搜索结合；Hard-CAD 为每对修订保留逐项要求标识与测量可用性状态。',
  relThisPaper:'本论文',
  relHardFocus:'声明式契约 + 配对记录 + 重放',
  relHardRel:'将要求 ID、检查对象、坐标系、单位、状态/路径与边界绑定为带哈希的诊断记录，把局部状态跃迁与全局变化关联起来。',
  ifaceVoidTitle:'Hard-CAD · 声明留空区域（80/84 一致）',
  ifaceVoidDesc:'测量侵入声明留空开口的材料体积。两种检查器在 84 条配对要求变化中有 80 条判定一致。',
  ifaceRimTitle:'CADGenBench · 配合边缘接口（4/84 差异）',
  ifaceRimDesc:'同时要求孔口周围边缘保留完整实体材料。在 4 个案例中，开口畅通满足 Hard-CAD 禁入检查，但未通过边缘保留标准。',
  atlasFuture1Desc:'将实体、特征与坐标参考绑定到原生 CAD 约束或语义 PMI（可靠区分面 A 与面 B）。',
  atlasFuture2Desc:'共享初始候选方案、固定预算与控制器，并加入未披露检查以衡量真实的修复收益。',
  atlasFuture3Desc:'将静态与刚体扫掠检查扩展至铰链旋转弧线、结构变形、载荷与制造公差。',
  mapNote:'表中定位反映论文讨论的概念关系，并不表示直接排名或已测得的优劣。',
  inspectLink:'三维对比工作室 ↗', replayLink:'交互式证据回放 ↗', pumpDemoLink:'工艺流程泵 3D 演示 ↗',
  cad15ReportLink:'cad15 诊断报告 ↗', cad30ReportLink:'cad30 诊断报告 ↗',
  slidesChip:'演讲幻灯片 (PDF) ↗', posterChip:'A0 学术海报 (PDF) ↗',
  footerSlides:'幻灯片（PDF）', footerPoster:'A0 海报'
});

Object.assign(extra.ja,{
  navOverview:'概要', navStudio:'3D スタジオ',
  proofIou:'Δ 全体 IoU', proofExtra:'Δ 余剰材料', proofBore:'側面穴の空洞', proofBoreVal:'0 → 28.27 mm³ · 違反',
  heroSlides:'発表スライド (PDF) ↗', heroPoster:'A0 ポスター (PDF) ↗',
  presetInitial:'初期', presetSplit:'分割比較', presetRevision:'修訂',
  paradoxLead:'Ø6 mm 側面穴の中心軸（y = 0）断面では、修訂後に入口を塞ぐ厚さ 1 mm の壁が生じています。下表は部品全体の重なり指標と、宣言された各禁止領域の測定値を対比します。',
  boreBefore:'初期 · 開口（y = 0）', boreAfter:'修訂 · 1 mm 壁で閉塞（y = 0）',
  boreBeforeVal:'0.00 mm³ · 合格', boreAfterVal:'28.27 mm³ · 違反',
  boreOriginal:'グラフィカルアブストラクト ↗',
  viewerRegion:'検査領域', viewerOpenStudio:'3D スタジオを開く ↗',
  studyCutawayCap:'半断面鋼製ガイドブッシュ <span class="whitespace-nowrap">(R<sub>b</sub> = 5.15 mm)</span> と銅製軸 <span class="whitespace-nowrap">(R<sub>s</sub> = 5.00 mm)</span>（偏心量 <span class="whitespace-nowrap">e = 0.12 mm</span>）。',
  fig2Cap:'<strong class="text-zinc-900">図 2. 実行アーキテクチャ。</strong>要件は正規 ID（<span class="font-mono">q</span>）を共有し、契約・参照・適用範囲・チェッカーの一致を確認した上で、両版の B-Rep 測定値を決定論的判定（<span class="font-mono">REGRESSION</span> / <span class="font-mono">REPAIR</span> / <span class="font-mono">UNCHANGED</span> / <span class="font-mono">UNAVAILABLE</span>、<span class="font-mono">null ≠ 0</span> を保持）へ対応付けます。',
  origFigLink:'論文原図を見る ↗',
  historyTitle:'モデリング履歴ではなく設計意図を検証',
  historyDesc:'異なる 2 つの CAD 特徴ツリーから同一の貫通穴が得られます。契約は特定の作成手順ではなく、宣言された空洞領域を評価します。',
  historyStep1:'スケッチのポケット', historyOr:'または', historyStep2:'円柱のブール減算', historyStep3:'同一の貫通穴',
  fig3Cap:'<strong class="text-zinc-900">図 3. 修訂コホート。</strong>適格な 41 対の修訂における全体 IoU と余剰材料の変化（38 対は原点に留まり、<span class="font-mono">cad15</span> は全体 IoU が上昇する一方側面穴が塞がり、<span class="font-mono">cad30</span> は空洞が開通する一方余剰材料が +1,987 mm³ 増加）。',
  transUnchanged:'変化なし', transCad15:'cad15 回帰', transCad30:'cad30 修復',
  decodingTitle:'出力デコード感度の再実行対照（169 / 169 件の局所判定）',
  decodingBody:'同一のアーカイブ B-Rep 形状に対して保存済みテンプレート回答 30 件（適用端点 77 件）を再実行することで、パーサー失敗と幾何欠陥を分離できます。8 件の回答には外側の Markdown コードフェンスが含まれており、除去により欠落した 20 件の切除をすべて回復し、<strong>169 / 169</strong> 件の局所判定を再現しました。',
  decCol1:'デコード条件', decCol2:'回復した切除数', decCol3:'再現した局所判定',
  decRow1:'厳格な JSON', decRow2:'外側コードフェンス除去',
  repATitle:'ガイド / 軸すきま', repBTitle:'軸 / カバー組立順', repCTitle:'キャリッジ / ストップ行程',
  repEdit:'変更', repClearance:'すきま', repReq:'要件基準', repSwept:'掃引干渉', repThresh:'検査閾値', repTravel:'有効行程',
  repAEdit:'穴 x：0.12 → 0.03 mm', repBEdit:'カバー先 → 軸先', repCEdit:'ストップ x：26 → 28 mm',
  repAPass:'≥ 0.05 mm · 合格', repBPass:'≤ 10⁻⁵ mm³ · 合格', repCPass:'≥ 18 mm · 合格',
  fig4Cap:'<strong class="text-zinc-900">図 4. 実行された編集と要件紐付け測定。</strong>すきま、挿入順、直線行程での編集・B-Rep 検査・再実行を示します。数値閾値（10⁻⁵ mm³）は製造公差ではなく、フィードバック比較は修復効果の証明ではありません。',
  relColWork:'関連研究', relColFocus:'主な焦点', relColRelation:'Hard-CAD との関係',
  relBenchFocus:'幾何・特徴・編集の評価',
  relBenchRel:'高 IoU でも貫通穴が塞がる観察が局所検査の動機となり、Hard-CAD の <code class="text-xs">cad15</code> は別の低 IoU 修訂対です。',
  relTestsFocus:'実行可能な幾何・位相テスト',
  relTestsRel:'プロンプト別の実行可能検査とフィードバックを提供。Hard-CAD は独立した固定予算プロトコルで外部転移監査を行います。',
  relCitFocus:'制約意図ツリーと修復',
  relCitRel:'推定された設計意図を制約ツリー化。Hard-CAD は固定検査条件下で宣言された対象と座標系を結合します。',
  relGenFocus:'局所接合インターフェース検査',
  relGenRel:'保持・禁止インターフェースを評価。固定姿勢チェッカー出力の結合で 80/84 件の対応ラベルを再現（4 件は判定基準の差）。',
  relTraceFocus:'編集保持と修復メモリ',
  relTraceRel:'形状保持指標と局所修復探索を組み合わせ。Hard-CAD は修訂対ごとに要件 ID と測定可用性を保持します。',
  relThisPaper:'本論文',
  relHardFocus:'宣言的契約 + 対応記録 + 再実行',
  relHardRel:'要件 ID、対象、座標系、単位、状態/経路、境界をハッシュ付き診断記録に結び付け、局所遷移と全体差分を連結します。',
  ifaceVoidTitle:'Hard-CAD · 宣言空洞（80/84 一致）',
  ifaceVoidDesc:'宣言された空開口に侵入する材料体積を測定。84 件の対応要件遷移のうち 80 件で両チェッカーが一致します。',
  ifaceRimTitle:'CADGenBench · 周囲リム基準（4/84 相違）',
  ifaceRimDesc:'開口周囲のリム材料の残存も要求。4 件では空洞が Hard-CAD の禁止領域検査を通過する一方、リム基準を満たしません。',
  atlasFuture1Desc:'ネイティブ CAD 制約や意味 PMI を参照し、実体・特徴・座標系を独立に紐付けます（面 A と面 B の区別）。',
  atlasFuture2Desc:'初期案・予算・制御器を揃え、未開示の検査を含めて真の修復効果を検証します。',
  atlasFuture3Desc:'静的・剛体掃引検査をヒンジ回転弧、構造変形、荷重、製造公差へと拡張します。',
  mapNote:'表中の位置付けは論文で論じた概念上の関係を示し、直接の順位や測定された優位性を意味しません。',
  inspectLink:'3D 比較スタジオ ↗', replayLink:'インタラクティブ証拠再生 ↗', pumpDemoLink:'プロセスポンプ 3D デモ ↗',
  cad15ReportLink:'cad15 レポート ↗', cad30ReportLink:'cad30 レポート ↗',
  slidesChip:'発表スライド (PDF) ↗', posterChip:'A0 ポスター (PDF) ↗',
  footerSlides:'スライド（PDF）', footerPoster:'A0 ポスター'
});

Object.assign(extra.ko,{
  navOverview:'개요', navStudio:'3D 스튜디오',
  proofIou:'Δ 전체 IoU', proofExtra:'Δ 초과 재료', proofBore:'측면 구멍 공간', proofBoreVal:'0 → 28.27 mm³ · 위반',
  heroSlides:'발표 슬라이드 (PDF) ↗', heroPoster:'A0 포스터 (PDF) ↗',
  presetInitial:'초기', presetSplit:'분할 비교', presetRevision:'수정',
  paradoxLead:'Ø6 mm 측면 구멍 중심축(y = 0) 단면에서 수정 후 입구를 막는 1 mm 두께의 벽이 확인됩니다. 아래 표는 전체 겹침 지표와 선언된 금지 절삭 요구사항을 대조합니다.',
  boreBefore:'초기 · 개방 구멍 (y = 0)', boreAfter:'수정 · 1 mm 벽으로 막힘 (y = 0)',
  boreBeforeVal:'0.00 mm³ · 통과', boreAfterVal:'28.27 mm³ · 위반',
  boreOriginal:'그래픽 초록 ↗',
  viewerRegion:'검사 영역', viewerOpenStudio:'3D 스튜디오 열기 ↗',
  studyCutawayCap:'반단면 강철 가이드 부싱 <span class="whitespace-nowrap">(R<sub>b</sub> = 5.15 mm)</span>과 구리 축 <span class="whitespace-nowrap">(R<sub>s</sub> = 5.00 mm)</span>, 편심 <span class="whitespace-nowrap">e = 0.12 mm</span>.',
  fig2Cap:'<strong class="text-zinc-900">그림 2. 실행 구조.</strong> 요구사항은 정규 식별자(<span class="font-mono">q</span>)를 공유하며 계약·참조·범위·검사기 일치를 검증한 뒤 두 버전의 B-Rep 측정을 결정론적 판정(<span class="font-mono">REGRESSION</span> / <span class="font-mono">REPAIR</span> / <span class="font-mono">UNCHANGED</span> / <span class="font-mono">UNAVAILABLE</span>, <span class="font-mono">null ≠ 0</span> 보존)으로 연결합니다.',
  origFigLink:'논문 원도 보기 ↗',
  historyTitle:'모델링 이력이 아닌 설계 의도 검증',
  historyDesc:'서로 다른 두 CAD 특징 트리가 동일한 관통 구멍을 생성합니다. 계약은 단일 스크립트가 아닌 선언된 빈 공간을 평가합니다.',
  historyStep1:'스케치 포켓', historyOr:'또는', historyStep2:'원통 불리언 차집합', historyStep3:'동일한 관통 구멍',
  fig3Cap:'<strong class="text-zinc-900">그림 3. 수정 코호트.</strong> 적격 수정 41쌍의 전체 IoU 및 초과 재료 변화(38쌍은 원점에 위치; <span class="font-mono">cad15</span>는 전체 IoU가 증가하면서 측면 구멍이 막혔고 <span class="font-mono">cad30</span>은 빈 공간이 해소되며 초과 재료가 +1,987 mm³ 증가).',
  transUnchanged:'유지', transCad15:'cad15 회귀', transCad30:'cad30 복구',
  decodingTitle:'출력 디코딩 민감도 재실행 대조 (169 / 169 국소 판정)',
  decodingBody:'동일한 아카이브 B-Rep 형상에 대해 저장된 템플릿 응답 30개(적용 끝점 77개)를 재실행하면 파서 오류와 형상 결함을 분리할 수 있습니다. 8개 응답에 외부 마크다운 코드 펜스가 포함되어 있었으며, 이를 제거하자 누락된 20개 절삭이 모두 복구되어 <strong>169 / 169</strong> 국소 판정이 재현되었습니다.',
  decCol1:'디코더 조건', decCol2:'복구된 절삭 수', decCol3:'재현된 국소 판정',
  decRow1:'엄격한 JSON', decRow2:'외부 코드 펜스 제거',
  repATitle:'가이드 / 축 틈새', repBTitle:'축 / 덮개 조립 순서', repCTitle:'캐리지 / 스토퍼 행정',
  repEdit:'수정', repClearance:'틈새', repReq:'요구 기준', repSwept:'스윕 간섭', repThresh:'검사 임계값', repTravel:'유효 행정',
  repAEdit:'구멍 x: 0.12 → 0.03 mm', repBEdit:'덮개 먼저 → 축 먼저', repCEdit:'스토퍼 x: 26 → 28 mm',
  repAPass:'≥ 0.05 mm · 통과', repBPass:'≤ 10⁻⁵ mm³ · 통과', repCPass:'≥ 18 mm · 통과',
  fig4Cap:'<strong class="text-zinc-900">그림 4. 실행된 수정 및 요구사항 기반 측정.</strong> 틈새, 삽입 순서, 직선 행정에 대한 수정·B-Rep 검사·재실행을 보여 줍니다. 수치 임계값(10⁻⁵ mm³)은 제조 공차가 아니며 피드백 비교는 수정 효과를 입증하지 않습니다.',
  relColWork:'관련 연구', relColFocus:'핵심 초점', relColRelation:'Hard-CAD와의 관계',
  relBenchFocus:'형상·특징·편집 평가',
  relBenchRel:'높은 IoU에서도 관통 구멍이 막힌 관찰이 국소 검사의 동기가 되며, Hard-CAD의 <code class="text-xs">cad15</code>는 별도의 낮은 IoU 수정 쌍입니다.',
  relTestsFocus:'실행 가능한 형상·위상 테스트',
  relTestsRel:'프롬프트별 실행 검사와 피드백을 제공합니다. Hard-CAD는 별도의 고정 예산 프로토콜로 외부 전이 감사를 수행합니다.',
  relCitFocus:'제약 의도 트리 및 수정',
  relCitRel:'추론된 설계 의도를 제약 트리로 구성합니다. Hard-CAD는 고정 검사 조건에서 선언된 대상과 좌표계를 결합합니다.',
  relGenFocus:'국소 접합 인터페이스 검사',
  relGenRel:'유지/금지 인터페이스를 측정합니다. 고정 자세 검사기 출력을 결합하면 80/84개 쌍 라벨이 재현됩니다(4개 차이는 판정 기준).',
  relTraceFocus:'편집 보존 및 수정 메모리',
  relTraceRel:'형상 보존 지표와 국소 수정 탐색을 결합합니다. Hard-CAD는 수정 쌍마다 요구사항 ID와 측정 가능 상태를 보존합니다.',
  relThisPaper:'이 논문',
  relHardFocus:'선언적 계약 + 쌍별 기록 + 재실행',
  relHardRel:'요구사항 ID, 대상, 좌표계, 단위, 상태/경로, 경계를 해시 진단 기록에 결합해 국소 전이와 전체 변화를 연결합니다.',
  ifaceVoidTitle:'Hard-CAD · 선언 빈 공간 (80/84 일치)',
  ifaceVoidDesc:'선언된 빈 개구부를 침범한 재료 부피를 측정합니다. 두 검사기는 84개 쌍별 요구사항 전이 중 80개에서 일치합니다.',
  ifaceRimTitle:'CADGenBench · 주변 림 기준 (4/84 차이)',
  ifaceRimDesc:'구멍 주변 림의 온전한 재료도 요구합니다. 4개 사례에서는 개방된 공간이 Hard-CAD 금지 검사는 통과하지만 림 기준은 충족하지 못합니다.',
  atlasFuture1Desc:'개체, 특징, 좌표 참조를 원본 CAD 제약 또는 의미 PMI에 독립적으로 연결합니다(면 A와 면 B 구분).',
  atlasFuture2Desc:'초기 제안, 예산, 제어기를 공유하고 비공개 검사를 포함해 실제 수정 효과를 측정합니다.',
  atlasFuture3Desc:'정적 및 강체 스윕 검사를 힌지 회전 궤적, 구조 변형, 하중, 제조 공차로 확장합니다.',
  mapNote:'표의 위치 지정은 논문에서 논의된 개념적 관계를 반영하며 직접 순위나 측정된 우월성을 뜻하지 않습니다.',
  inspectLink:'3D 비교 스튜디오 ↗', replayLink:'인터랙티브 근거 재생 ↗', pumpDemoLink:'공정 펌프 3D 데모 ↗',
  cad15ReportLink:'cad15 보고서 ↗', cad30ReportLink:'cad30 보고서 ↗',
  slidesChip:'발표 슬라이드 (PDF) ↗', posterChip:'A0 포스터 (PDF) ↗',
  footerSlides:'슬라이드 (PDF)', footerPoster:'A0 포스터'
});
setLocale(locale);
