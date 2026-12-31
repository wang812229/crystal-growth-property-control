// 从已审阅报告生成，研究设想不计入论文目录。
export default [
  {
    "date": "2026-12-31",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-31",
    "scope": "由掺 Er 钨酸钙异质外延出发，比较相同实测残余应变下 A 位稀量 Sr 替换的电信跃迁。相稳定性、可合成性及新颖性均待确认。",
    "limitations": [
      "已查公开期刊和预印本、网络专利与学位关键词结果。公开学位库、WIPO/Espacenet/CNIPA、未索引同族专利与补充材料尚待逐项核查。"
    ],
    "ideas": [
      {
        "id": "cawo4-er-sr-epitaxy-matched-strain",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "用同残余应变的低 Sr 掺铒钨酸钙外延膜对比局域取代和晶格应变",
        "material": "(Ca₁₋ₓSrₓ)WO₄:Er，先筛低 x。假定 Sr²⁺ 等价进入八配位 Ca²⁺ 位，Er 目标浓度与母文一致约 30 ppm，真实配位、聚集和补偿位未知。样品衬底为 YSZ/SOI(001) 与体 YSZ(001)。",
        "evidenceLevel": "母文 arXiv:2612.47413v1 的方法、图 2–7 和表 I 实际已读。衍射/截面显微与不同衬底的 Er Y₁–Z₁ 光谱是观察。应变贡献、界面缺陷与谱孔变化机制有待进一步量化。",
        "question": "校准两个衬底的无 Sr 基线后，残余应变匹配的膜中，还能观测到随实测 Sr 含量的 Y₁–Z₁ 峰位余量吗？",
        "prediction": "若实际 Sr 取代局域地改变 Er–O 配位或电荷补偿环境，两个基底上将有可重复的 Sr 相关峰位余量，或随局域无序增长的非均匀展宽。若两组数据落在同一个以实测应变解释的峰位关系上，且残差小于批间波动，当前分辨率下不支持独立局域调节。谱孔宽度另检，峰位偏移和相干改善没有预设同向关系。",
        "basis": "Ca/Sr 同族且通常为 +2；按相同八配位参考，Sr²⁺ 大于 Ca²⁺，有机会改变 A–O 平均距离、键角与有效化学压力。两者无局域 3d/4d/5d 磁矩，保留 W⁶⁺ 5d⁰ 的 WO₄ 骨架设计，通过 Er³⁺ 4f 的晶场读出局域结构。Sr/Ca 电负性也不同，但不能由此推断载流子数、SOC 或谱移方向。Sr 替换按形式价无需额外补偿，Er³⁺ 替换 Ca²⁺ 仍有电荷补偿问题，A 位空位、杂质或其他缺陷组合的实际贡献未知。化学与机械应变作用不同，价态相同也可能改写位点偏好、界面耦合和膜内偏聚。",
        "difference": "已有 Ca/Sr 白钨矿固溶粉末和 Sr 改性的 CaWO₄:Er/Yb 粉末温敏发光。这里限定为纯 Er 稀掺、外延两基底应变匹配对照、针对 1.5 µm Y₁–Z₁ 并单独记录谱孔宽。先前粉末结果只作相与配位类比。",
        "feasibility": "沿母文 CaWO₄:Er MBE 线路，先验证新增 Sr 源稳定性、现有光谱低温平台及成分检测限。使用能分辨低 Sr 的定量方法和独立厚度标定。Er 处于 ppm 量级时使用校准后的 SIMS 或等效高灵敏方法。",
        "risks": "可能出现 A 位分离、Sr 富集或与基底反应，缓冲层厚度和退火也能引入额外缺陷。面内平均应变相同仍可能有厚度方向应变梯度。跨基底比较需校准各自无 Sr 的零点，避免将界面差解释成局域配位。",
        "nextStep": "以母体和两档低 Sr 名义投料、每种基底至少两个可比试样独立制膜。先验 XRD/RSM 和成分，再以相同测量协议核对峰位、线宽与谱孔。",
        "plan": [
          "先在体 YSZ 建立低 Sr 生长序列，记录通量与相，安排相同膜厚及退火热程。以高分辨非对称倒易图核验轴向应变和主相，SIMS 深度剖析、校准 XRF 或其他适当定量表征核对 Sr 分布及 Er 供应是否可比。",
          "将能重复的固溶条件移植到 15 nm 缓冲 SOI，在两基底均做 x=0 和低 x 同热史，重复低功率 PLE、谱孔以及温依。用 x=0 测基底截距，再选残余应变交叠样品，而不是从名义成分拟合应变。"
        ],
        "controls": [
          "CaWO₄:Er x=0、两个实测低 Sr 含量、匹配薄膜厚度和退火。独立的 SrWO₄ 仅作结构与相峰参照，先核是否适合作同基底外延端元。"
        ],
        "falsifiers": [
          "若测不到可复现 Sr 掺入，或出现晶相分离、明显深度偏聚，使得不存在应变交叠的单相样本，停止把光学变化解释为均匀取代。",
          "若应变匹配后带 Sr 组无可辨额外峰移或展宽，局域独立效应未获支持。若只出现谱孔变化，优先检验界面与电荷噪声。"
        ],
        "queries": [
          "2026-12-31｜CaWO4 SrWO4 Er erbium solid solution thin film strain silicon",
          "2026-12-31｜Ca1-xSrxWO4 Er thin film YSZ 1.5 micron patent thesis",
          "2026-12-31｜CaWO4 Sr Er Ca-site substitution buffered silicon YSZ telecom site:patents.google.com OR site:arxiv.org",
          "2026-12-31｜CaSrWO4 Er3+ strain YSZ optical film patents thesis"
        ],
        "remainingChecks": [
          "待查学位全文、国际专利同族和显微结构数据库，补核含 Er 薄膜专利中未出现在题名的 Sr 共掺实施例。"
        ],
        "priorArt": [
          {
            "title": "Room-temperature co-precipitation synthesis of (Ca,Sr,Ba)WO₄ solid solutions: Structural refinement, morphology and band gap tuning",
            "url": "https://doi.org/10.1016/j.ceramint.2020.06.144",
            "overlap": "粉体 Ca/Sr 固溶及晶胞随组分变化已报道。",
            "access": "公开摘要和作者展示的结构段"
          },
          {
            "title": "Sr/Mg modification of Er³⁺/Yb³⁺-codoped CaWO₄ upconversion phosphors",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5327477/",
            "overlap": "Sr 对稀土掺杂钙钨酸盐粉体发光的影响有直接先例。",
            "access": "PMC 公开正文"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Ca/Sr 固溶或其 Er/Yb 共掺粉末发光本身作为新路线",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5327477/",
        "reason": "已有直接的组分和光学先例，保留为差异对照。"
      }
    ]
  },
  {
    "date": "2026-12-30",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-30",
    "scope": "围绕 Cr₂Si₂Te₆ 的 Te 缺位与退火响应，查 Cr₂Si₂Te₆₋ᵧSeᵧ 固溶式、同义式、硒端元和 Te 化学势。相稳定性、可制备性与新颖性仍待核。",
    "limitations": [
      "已检公开论文、预印本、专利索引与公开学位摘要。WIPO、Espacenet、CNIPA、晶体结构数据库和全文学位库待扩查。尚未测得 Se 固溶度或实际占位。"
    ],
    "ideas": [
      {
        "id": "cst-dilute-se-te-activity-controls",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在等价少量 Se 替换的 Cr₂Si₂Te₆ 中分离配位几何与 Te 缺位的退火效应",
        "material": "Cr₂Si₂Te₆₋ᵧSeᵧ 的稀释取代系列。假设 Se²⁻ 进入 Te²⁻ 位，实际占位和空位补偿未知。每个实际 Se 含量配两种 Te 活度的同热史对照。",
        "evidenceLevel": "母文 arXiv:2612.46576v1 的图 1–7、表 I–II 和实验 §IV。磁输运与 STM 是实测，Te 缺位和 Cr 跨位归属部分依赖模型。",
        "question": "在实际缺陷密度可匹配的样品中，少量 Se 替换是否仍会改变低温面外磁各向异性或同类跳跃输运？",
        "prediction": "若几何和配体轨道共同影响各向异性，在主相与表面缺陷密度匹配时，Se 组应出现可重复的晶胞或局域配位变化，并相应改变两种磁场几何的磁化差。若同一 Te 空位密度下各向异性与低温输运都重合，优先保留缺陷主导解释。若电阻只与体副相比例相关，本试验不支持局域机制。",
        "basis": "Se/Te 同族且按形式价等价，未假定载流子数必然恒定。按相同配位参照 Se²⁻ 较小，可能改变 Cr–Q 键长、键角、层间接触和 Cr 3d–配体 p 杂化。Se 4p 和 Te 5p 的电负性、极化性与自旋轨道耦合不同，可能改变交换和各向异性。此设计保留 Cr 磁位，与直接磁稀释不同。键角改变、实际缺位、Cr 反位与相分离都可能使效应竞争，无法从离子半径给出确定符号。Se 的热力学活度和挥发路径也需独立控制。",
        "difference": "学位论文已计算全 Se 端元的磁光性质，已有薄膜和退火文献。此处只测试小比例等价 Se 与两档 Te 活度的交叉设计，并用同密度视野、体成分和同热程限定磁性/输运响应。",
        "feasibility": "先做可控硫属元素化学势的少量试样，在满足实验室封管与气氛操作规范的条件下使用既有自助熔剂设备。XRD、WDS/EDS、低温磁输运用于筛查，定量 STM 只对通过成分和相纯度筛查的晶体进行。",
        "risks": "Se 掺入率未明，硒化物/富 Te 相可能析出，局域配位易与表面解理历史混淆。全 Se 端元的同构性与可制备性未知。",
        "nextStep": "同炉制备母体和两档低名义 Se，逐晶做 WDS 与单晶衍射；只有出现可复现固溶才开展同热史 Te 活度对照。",
        "plan": [
          "母相及低 Se 小规模梯度按实际化学式复核。保留未退火切片及同温、同时间的 Te 活度对照，避免把体系化学组成和温程同时改掉。",
          "用相纯度检查、WDS 映射、多个微区 STM 偏压与占位敏感表征约束成分；以正负温扫和两个磁场几何测磁性，固定接触与电流做电阻。"
        ],
        "controls": [
          "同炉母体、实测低 Se 组成、未退火样和等热历史控制。全 Se 端元只作相组成参照，优先核实结构与是否可得。"
        ],
        "falsifiers": [
          "若实际 Se 浓度不随名义投料改变、出现多相或同批变化超过浓度趋势，停止往物性方向扩样。",
          "若跨批的各向异性只随空位计数变化，且 Se 组成没有可辨的剩余效应，则不支持独立配体调节假设。"
        ],
        "queries": [
          "2026-12-30｜Cr2Si2Te6-xSex OR Cr2Si2(Te1-xSex)6 OR Cr2Si2Te6−xSex selenium",
          "2026-12-30｜Cr2Si2Te6 Cr2Si2Se6 Se isovalent solid solution annealing thesis patent",
          "2026-12-30｜Cr2Si2Te6 Te vapor annealing vacancies STM growth Te-rich",
          "2026-12-30｜Cr2Si2Te6 Se substitution site:arxiv.org OR site:patents.google.com"
        ],
        "remainingChecks": [
          "补查 Cr–Si–Se–Te 相平衡、中文学位全文与结构数据库；以相同主题词复查各国专利同族和中文检索式。"
        ],
        "priorArt": [
          {
            "title": "Synthesis and crystal structure of a new layered phase: The chromium hexatellurosilicate Cr₂Si₂Te₆",
            "url": "https://doi.org/10.1016/0022-4596(88)90049-7",
            "overlap": "母相合成与衍射结构基线。",
            "access": "出版页摘要"
          },
          {
            "title": "以第一原理計算研究碳族硫族酸鉻化合物的電子結構及磁光效應",
            "url": "https://ndltd.ncl.edu.tw/cgi-bin/gs32/gsweb.cgi?o=dnclcdr&s=id%3D%22109NTU05198064%22.&searchmode=basic",
            "overlap": "理论对比含 Cr₂Si₂Se₆ 的硒端元，相关端元预测已经存在。",
            "access": "学位库公开摘要"
          },
          {
            "title": "Electrical Transport Interplay with Charge Density Waves, Magnetization, and Disorder Tuned by 2D van der Waals Interface Modification",
            "url": "https://www.mdpi.com/2079-4991/15/10/737",
            "overlap": "既有层状材料的缺陷和改性综述。提到 Se 替换的其他体系，也讨论 Cr₂Si₂Te₆。",
            "access": "公开全文相关章节"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "单独把 Cr₂Si₂Se₆ 端元的理论磁性包装成新方向",
        "url": "https://ndltd.ncl.edu.tw/cgi-bin/gs32/gsweb.cgi?o=dnclcdr&s=id%3D%22109NTU05198064%22.&searchmode=basic",
        "reason": "既有学位论文覆盖该硒端元的第一性原理物性。作为查新对照。"
      }
    ]
  },
  {
    "date": "2026-12-29",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-29",
    "scope": "从 Ni₂₋ₓCoₓScSbO₆ 正式论文和 SI 出发，核对 Ni₂ScSbO₆、Zn/Mg 稀释与高场中子联合关键词、同族既有成分相图及可访问的学位材料。新颖性、相稳定性和可制备性仍待核。",
    "limitations": [
      "网页检索只覆盖公开可见索引、论文页和部分学位材料。以 Google Patents 限域的查询未找到相关命中，尚未逐条查 CNIPA、Espacenet、WIPO、中文学位库及结构数据库。未建立任何新固溶体的实证。"
    ],
    "ideas": [
      {
        "id": "ni-scsbo6-zn-dilution-spiral",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "用等价 Zn 稀释拆分 Ni₂ScSbO₆ 的高场自旋转向与额外均匀磁分量",
        "material": "Ni₂₋ₓZnₓScSbO₆，优先平行筛选名义 x=0、0.025、0.05。假设 Zn²⁺ 替代八面体 Ni²⁺，两种磁性 Ni 位中的偏好未知。加入同含量 Co 参照，有条件增做 Mg 稀释对照。Zn₂ScSbO₆ 仅是名义端元，端元能否保持母相未知。",
        "evidenceLevel": "母文 10.1103/gyqw-5yvm 正式正文图 4–8、11–12、表 II，补件 Sample synthesis 和图 S1–S4。实测区分低 Co 和母体的高场峰形，均匀磁矩大小及取向来自粉末约束精修。",
        "question": "同样的微量等价替换，如果以闭壳层离子稀释交换而移去 Co 的局域磁各向异性，能否保留母体磁场诱导的平面转向，却抑制低 Co 系列在 8 T 的额外 k=0 精修分量？",
        "prediction": "若 Co 局域磁各向异性与其高场响应更直接相关，实际 Zn 含量可匹配且 R3 主相不变时，初始零场的非公度主卫星应仍可辨，母体式的峰形转向可能保留。Zn 的高场额外 k=0 强度应较同实测含量 Co 更弱，非公度磁矩与峰宽则可能因稀释而变。若 Zn 或 Mg 都重复出现可辨的 k=0 分量，应优先检验交换通路稀释、局域应变、磁相共存或占位偏好，无需单独诉诸 Co 磁矩。因局域杂相造成变化时，该实验不判别假设。",
        "basis": "同电荷和六配位下 Shannon 有效离子半径 Ni²⁺ 约 0.69 Å，Zn²⁺ 约 0.74 Å，Mg²⁺ 约 0.72 Å。Zn²⁺ 的 3d¹⁰ 对应无本征未配对自旋，删去 Ni²⁺ 的 3d⁸ 磁位，仍允许小幅改变邻近 M–O 键长、M–O–M 键角和两条竞争交换路径。Mg²⁺ 同样属无局域 d 磁矩的等价对照，化学键离子性和占位偏好可不同。Co²⁺ 的 3d 壳层和各向异性提供有磁对照。此次不引入 4d/5d 重原子，考虑自旋轨道效应主要来自已有过渡金属局域配位和 Co 参照。等价替换按电荷计数无需补偿，实际氧缺位和 Ni 混价仍要检查。三维极性刚玉网络的交换经不同氧桥与晶格方向，不能用层间距类比。Zn 可能进入其他占位或形成 ZnO、锌锑氧化物等竞争相，且半径与配位只作化学类比。",
        "difference": "此处比较在同一实测低掺杂区间，以三组等热历史样品分离无磁稀释与磁性 Co 替换，并以同一磁场路径检查 k=0 散射是否出现。已确认的 Co 组成相图与更高 x 的磁螺旋阶梯作为对照，不列为材料候选。",
        "feasibility": "有氧化物固相条件、粉末 XRD、WDS 或 ICP、PPMS 可先筛相及磁化。确证弱卫星和 k=0 需要有低温 8 T 的高分辨中子粉末仪与克级样品。至少重复一批后才申请机时。",
        "risks": "Zn 可能偏好其他配位或形成副相，极低浓度下本征和杂相贡献可能同量级。精修占位和峰形有协方差，粉末衍射不能唯一分开微观共存与宏观相分离。端元和固溶度均未知。",
        "nextStep": "先做母体和最低两个名义 Zn 含量的小批粉，通过 XRD 与 WDS/ICP 确立相分数和实际 x，再用同一个热史测 2 K 磁化回线。",
        "plan": [
          "按母文固相制备窗口，从单独小批筛选 ZnO 部分替换 NiO 的起始配比并保留同炉空白与低 Co 样。用粉末精修查看 R3 主相、NiO、ZnO 和可能锌锑相，WDS 做颗粒分布，ICP 检查整体 Zn 和 Sb 比。必要时用 Zn K 边吸收谱验证配位，避免将衍射占据的共线参数解释为唯一位点。",
          "对通过组成筛查的各批做 2–100 K 的 ZFC/FC 和 2 K 升降场磁化，按相同预处理从零场到 8 T 并回零。若有中子时段，测 100 K 核基准和 1.5 K 的完整路径，目标为初始磁卫星、场中 k=0 与回扫残留。用同一背景和磁峰形评估是否支持非公度与 k=0 双分量。"
        ],
        "controls": [
          "同炉 Ni₂ScSbO₆、同实测浓度 Co 系列、候选 Zn 梯度、技术许可时同量 Mg 或无加场重置。独立检查 Zn 富集和名义端元的相组成，端元一旦变相只作相稳定性对照。"
        ],
        "falsifiers": [
          "若可复现的 R3 样品在 8 T 具有和 Co 对照同等的 k=0 分量，且扣除副相仍存在，削弱 Co 各向异性主导的假设。",
          "若未有足量 Zn 进入母相、出现强副相或不同批次的相分数和磁化变化主导信号，停止磁结构推断并缩小成分窗口。"
        ],
        "queries": [
          "2026-12-29｜Ni2-xZnxScSbO6 OR Ni2−xZnxScSbO6 OR Ni2-xMgxScSbO6",
          "2026-12-29｜Ni2ScSbO6 (Zn OR Mg) substitution magnetic neutron",
          "2026-12-29｜Ni2ScSbO6 zinc substitution site:patents.google.com",
          "2026-12-29｜Ni2ScSbO6 Zn Mg magnetic doping corundum thesis patents nonmagnetic Ni3TeO6"
        ],
        "remainingChecks": [
          "用精确化学式、Ni3TeO6-type、Zn-diluted 和刚玉衍生胚料异写扩展学位、专利和固溶相记录。补查 CNIPA、Espacenet、WIPO、中文学位和晶体结构数据库。"
        ],
        "priorArt": [
          {
            "title": "Lock-in spin structures and ferrimagnetism in polar Ni₂₋ₓCoₓScSbO₆ oxides",
            "url": "https://doi.org/10.1039/C8CC07556E",
            "overlap": "同母体、Co 等价取代和长周期锁定相，提供有磁取代参照。",
            "access": "机构仓储及正式期刊摘要"
          },
          {
            "title": "Devil’s staircase magnetic spirals in Ni₂₋ₓCoₓScSbO₆",
            "url": "https://doi.org/10.1103/dlvy-9bd9",
            "overlap": "较高 Co 浓度的变场螺旋及共存磁态。",
            "access": "刊方摘要和作者数据仓储说明"
          },
          {
            "title": "Synthesis, structural and magnetic properties of some transition metal oxides",
            "url": "https://era.ed.ac.uk/items/4b827875-b636-44e5-8476-dbb36855051c/full",
            "overlap": "学位论文已覆盖 Co 系列、结构与磁相图。",
            "access": "机构学位库页面和摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把提高 Co 浓度并寻找螺旋锁定相列成新候选",
        "url": "https://doi.org/10.1103/dlvy-9bd9",
        "reason": "已有更高浓度 Co 梯度、中子变场及磁相图，采用为对照。"
      }
    ]
  },
  {
    "date": "2026-12-28",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-28",
    "scope": "围绕九层 ABC 双栅器件的非互易输运和理论轨道畴，核查可逆单轴应变、面内磁场训练、近邻 ABC 石墨实验、专利与学位文献。",
    "limitations": [
      "开放来源核到了菱方石墨烯磁态、石墨烯应变器件与相关理论。两种取向的可逆应变联合磁训练仍待扩大查新，器件可靠性与跨样品复现待验证。"
    ],
    "ideas": [
      {
        "id": "abc9-tunable-uniaxial-strain-domain-training",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "双栅九层 ABC 石墨烯中用可逆单轴应变分辨轨道畴取向",
        "material": "石墨/hBN/九层 ABC 堆垛 C/hBN/石墨，封装层跨接带面内单轴位移的绝缘夹具。优先同一器件可逆卸载，并制作近似相差 60° 的晶向夹持对照。",
        "evidenceLevel": "本期 10.1088/0256-307X/44/2/020720 录用稿图 3(f)、表 1 与图 4，公开作者稿补图 S1。证据为双栅非互易纵阻，六畴是模型。",
        "question": "在同样 n、D 及低耗散下，单轴应变能否改变三个等价面内方位的响应权重，同时让正反面内训练场区别时间反演伙伴的 Rodd 符号？",
        "prediction": "若非互易响应由取向畴主导，固定栅点时，转动应变轴应改变多个纵向臂中奇电流分量的方位分布，反转小训练场有机会翻转剩磁分量。零应变重回初始权重。单轴机械扰动本身为时间反演偶，单靠它预计无法确定时间反演伙伴符号。若应变只改变零偏阻和偶分量，或奇成分不随训练而只随触点交换移动，优先解释为弹性散射、接触或热梯度。",
        "basis": "保留 C 的 p_z 导电骨架及 ABC 层间次序，通过可控面内键长和键角改变三重旋转对称及各方向跃迁。等价取代、价电子数补偿和磁性稀释在此设计不适用，避免把 3d/4d/5d 杂质、SOC 或异价无序引入。hBN 和石墨栅的厚度、扭角和层间滑移可能影响位移场或形成额外莫尔势。应变耦合系数、有效相干和域壁钉扎均未知。",
        "difference": "相关实验已有器件磁滞，理论已有菱方堆垛应变磁性。候选组合是固定九层、同片可逆应变与对称轴轮换，在相同双栅点用反向磁训练及多个纵压臂判别奇电流通道。",
        "plan": [
          "先做一片同结构、可卸载夹持器件和同层数固定片。AFM、Raman 复核层数和 ABC 畴，标定夹具传给封装片的应变，测试栅漏和回滞。",
          "选图 4 的共存区域和外侧对照，在零场回扫观察卸载、正反应变与正反面内训练。保留 I 反转、换电压臂、低幅激励、近零 B⊥ 和电子温度标定。用最少两个独立样品验证相同对称趋势。"
        ],
        "controls": [
          "零应变、两种取向、两个极化训练方向、偏离相图的栅点、同片反向测量与无应变热循环。若可行，另加 AB 堆垛或不同层数对照。"
        ],
        "falsifiers": [
          "若 Raman 及低偏压数据出现不可逆层滑、接触漂移、显著栅漏或应变传递不足，停止作畴归因。",
          "若 Rodd 不随可逆应变取向及训练历史重现，或仅和接点几何、热耗散关联，则该方位畴控制假设不足以解释信号。"
        ],
        "feasibility": "需干法叠层、电子束加工、稀释制冷、矢量磁场和可标定的低温绝缘应变夹具。可先用室温 Raman 与低温低偏压校准夹具。",
        "risks": "可用九层 ABC 片有限，夹持应变不均与热膨胀失配可能造成回滞。面内训练的微小倾角可能引出横向串扰。",
        "nextStep": "先复现母体固定栅点的 Rodd，再在一个安全可逆的应变档下测同一对电压臂，确认幅值和台阶稳定后增加方位。",
        "queries": [
          "2026-12-28｜Fermi lune rhombohedral graphene uniaxial strain domain nonreciprocal 9 layers",
          "2026-12-28｜rhombohedral nine-layer graphene strain nematic orbital magnetism patent thesis",
          "2026-12-28｜rhombohedral multilayer graphene piezo strain actuator graphene nematic",
          "2026-12-28｜site:patents.google.com graphene piezoelectric uniaxial strain multilayer gate"
        ],
        "remainingChecks": [
          "扩大到 CNIPA、WIPO 与中文学位库，按 transdimensional orbital magnetism、应变轴训练和 9L ABC 的异写继续检索。待确认相邻领域未公开的实验与夹持可靠性。"
        ],
        "priorArt": [
          {
            "title": "Transdimensional anomalous Hall effect in rhombohedral thin graphite",
            "url": "https://www.nature.com/articles/s41586-026-10471-1",
            "overlap": "多层厚度和双方向磁滞实验，可用作母体场训练的近邻验证。",
            "access": "出版社摘要和图目录"
          },
          {
            "title": "Electronic transport in suspended rhombohedral few-layer graphene and 1T-TaS2",
            "url": "https://edoc.ub.uni-muenchen.de/31500/",
            "overlap": "已有悬空 ABC 双栅、毫开尔文和面内/外磁场实验流程。",
            "access": "机构学位摘要与公开 PDF 片段"
          },
          {
            "title": "MEMS, US20150090043A1",
            "url": "https://patents.google.com/patent/US20150090043A1/en",
            "overlap": "悬空单层石墨烯的单轴应变与压阻用途，先例需纳入工艺差别。",
            "access": "公开专利摘要和应变条文"
          },
          {
            "title": "Magnetic gap opening in rhombohedral-stacked multilayer graphene from first principles",
            "url": "https://www.researchgate.net/publication/309008910_Magnetic_gap_opening_in_rhombohedral-stacked_multilayer_graphene_from_first_principles",
            "overlap": "轴向机械畸变对 ABC 磁性的理论线索。",
            "access": "公开摘要与检索片段"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "直接沿用母文的周期超晶格方案",
        "url": "https://arxiv.org/abs/2505.05414v1",
        "reason": "作者 v1 已讨论以超晶格势关联 Chern 能带，故不列为本站候选。"
      }
    ]
  },
  {
    "date": "2026-12-27",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-27",
    "scope": "围绕录用稿 MgMn₆Sn₆ 的单晶结构、磁各向异性和角度磁阻，检索 Mg 位 Zn 低取代、Zn 端元、已知 Mg/Ca 固溶、磁性及 166 相专利和学位线索。",
    "limitations": [
      "可公开检索的资料足以识别已知 Mg/Ca 固溶与母体单晶专利。Zn 的互溶、真实占位、配方稳定性和创新性仍待核实。"
    ],
    "ideas": [
      {
        "id": "dilute-zn-mg-site-mgmn6sn6",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "在 MgMn₆Sn₆ 的间隔层尝试低 Zn 取代，检验层间结构变化如何影响磁各向异性",
        "material": "目标配方 (Mg₁₋ₓZnₓ)Mn₆Sn₆，x=0、0.02、0.05 为名义筛选点。设计为 Mg 间隔层位低量 Zn 取代，实际位点、摄入、价态与母相保持均未知。",
        "evidenceLevel": "Swain 等 12 月 24 日 PR Research 录用，10.1103/h3jq-t1pz。公开作者稿 2609.23699v1 Methods、图 1–6 实读。易面磁化、12 T 强二重角度磁阻和六重等能图分别来自磁化、输运和 ARPES。",
        "question": "若 Zn 实际优先进入 Mg 位并保住 P6/mmm 结构，能否改变间隔层与邻接 kagome 层的键几何，同时在 Mn 含量和体饱和矩接近时改变硬轴磁化场与角度磁阻？",
        "prediction": "若间隔层重排是主要因素，硬轴磁化场的变化应在相纯低 Zn 系中随实测层距或 Mn–配体距离重现，且不只追随残余电阻变化。若随 x 只见残余电阻增大而硬轴磁化未系统变化，优先按散射解释。若饱和磁矩下降而 Zn 落到 Mn 位，改为评估化学磁稀释。",
        "basis": "Mg 与 Zn 可作名义二价、s 价电子数近似的比较，金属间相不直接指定整数氧化态或套用同配位氧化物离子半径。Zn 的满 3d 与电负性、金属配位尺度和 Mg 有别，可调相邻 Sn 环境和 Mn–Sn 间接交换。区别于直接用 Fe、Co 改 Mn 的 d 计数与磁矩，优先选闭壳层的间隔位候选。Ca 系已有实验，可作已知等价替换与结构比较。标签不预设化学压力正负，SOC 变化不能由原子序数直接判断。",
        "difference": "既有 Mg/Ca 系列建立了部分同构范围、磁性和竞争结构。此处拟检验 Mg/Zn 低取代与占位、层间结构和硬轴磁各向异性之间的关系。",
        "plan": [
          "先复现母体自助熔剂，低 Zn 试炉与母体一起建立物质损失和相图边界。每炉多片做 WDS/EPMA，比较 Mg、Zn、Mn、Sn 的实际比例与截面分布。粉末与单晶 XRD 分别核杂相、晶格、Sn 占位和堆垛，必要时采用异常散射或微区谱判占位。",
          "在成分均匀且相结构一致的组中，用同几何 MPMS 做 H∥ab、H∥c，再以匹配残余电阻的 PPMS 四端件做等温角扫。先报告残余阻、饱和磁化、硬轴所需场与二、四、六次系数随实测组分的变化。"
        ],
        "controls": [
          "母体重复炉、来源已核的低 Ca 样、Zn/Sn 富残料作竞争相识别、与候选残余电阻接近的母体重复试片。ZnMn₆Sn₆ 端元只作相筛候选。"
        ],
        "falsifiers": [
          "两批均无可检的 Zn 摄入，或出现 Sn 通量夹杂、Zn 富析出、Mn₃Sn₂ 或互生且无法分离时暂停输运解释。",
          "若占位确认在 Mg 位且层距有变化，但磁化各向异性在独立批误差内无变化，否定该可测量区间的层间控制假设。若只变磁阻但不变磁响应，先查无序和几何。"
        ],
        "feasibility": "自助熔剂、单晶衍射、WDS/EPMA、MPMS 和角度 PPMS 可完成首轮。正式占位证据不足时，再评估同步辐射反常散射。",
        "risks": "Zn 和 Mg 的熔料损失与 Sn 富二次相可能改变实际 Mn:Sn 比。局域反位、偏析和不同堆垛均可重排磁响应。",
        "nextStep": "先制备母体与一个低 Zn 名义点，盲测多片成分、Powder XRD 与磁化。确定 Zn 摄入和相纯后再排完整梯度与角扫。",
        "queries": [
          "2026-12-27｜ZnMn6Sn6 OR Mg1-xZnxMn6Sn6 kagome magnet single crystal patent thesis",
          "2026-12-27｜MgMn6Sn6 Zn substitution manganese stannides magnetoresistance",
          "2026-12-27｜Mg1-xCaxMn6Sn6 solid solution magnetic anisotropy patent thesis",
          "2026-12-27｜Zn RMn6Sn6 kagome Mn Sn phase"
        ],
        "remainingChecks": [
          "待完善 Zn–Mn–Sn 与 Mg–Zn–Mn–Sn 相图、中文学位库和专利权利要求族表，尝试按百分数、反位和间隔层异写核早期数据。当前属待查新假设。"
        ],
        "priorArt": [
          {
            "title": "A magnetic study of Mg1−xCaxMn6Sn6 compounds (0.0≤x≤0.7)",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S092583889700265X",
            "overlap": "已制备 Mg/Ca 固溶并测磁性，提到失去碱土金属时的 Mn₃Sn₂ 杂相。",
            "access": "出版社摘要、结构与磁性片段"
          },
          {
            "title": "Mazet 学位论文，Mg/Ca–Mn–Sn 固溶与竞争结构",
            "url": "https://docnum.univ-lorraine.fr/public/SCD_T_2000_0131_MAZET.pdf#page=31",
            "overlap": "列 Mg/Ca 不同成分的结构和磁性，给出可能的堆垛转变约束。",
            "access": "机构学位 PDF 检索页"
          },
          {
            "title": "New intermetallic compounds, their use and a process for preparing the same",
            "url": "https://data.epo.org/publication-server/rest/v1.2/publication-dates/20110713/patents/EP2107575NWB1/document.pdf#page=15",
            "overlap": "明确列出 MgMn₆Sn₆ 磁热基元。Zn 列在另一结构的取代列表，仍需按专利同族扩核。",
            "access": "欧洲专利 PDF 公开权利要求片段"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Mg/Ca 宽成分固溶的磁性作为新候选",
        "url": "https://www.sciencedirect.com/science/article/abs/pii/S092583889700265X",
        "reason": "同一固溶系列及其磁性已有论文与学位研究，应作为已知结构对照。"
      }
    ]
  },
  {
    "date": "2026-12-26",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-26",
    "scope": "以本期补读的六方 Mn₃₋ₓGa 磁弹性数据为母体，核查 Mn–Ga–Al 化学式异写、D0₁₉/D0₂₂ 竞争相、快淬合金、异常 Hall、变温衍射、可公开检索的预印本、学位和专利线索。",
    "limitations": [
      "Mn–Ga–Al 快淬合金已有工作，本期只提出固定实测 Mn 并控制热历史下的低 Al 占位实验。相稳定性、占位、互溶和新颖性仍待核查。"
    ],
    "ideas": [
      {
        "id": "fixed-mn-dilute-al-hex-mn-ga",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在等实测 Mn 的六方 Mn–Ga 带材中，用低 Al 取代检验磁异常的临界体积",
        "material": "目标配方 Mn₂.₈(Ga₁₋ᵧAlᵧ)，初筛 y=0、0.02、0.05。目标保持实测 Mn/(Ga+Al) 和退火热历史一致。Al 预计优先进入类 Ga 位，是否与 Ga 同时补占 Mn 位未知。",
        "evidenceLevel": "Song 等 PRB DOI 10.1103/wzlq-x16q，公开作者稿 arXiv:2604.00482v2 Methods、图 1–5 实读。磁异常 T_d 附近体积近似重合，Mn₂.₈Ga 在独立低温区出现峰劈裂。",
        "question": "在同一六方室温相和相近实测 Mn 含量下，是否可通过低 Al 优先改变母相的体积与局域键角，使 T_d 改变，同时保留相近的磁异常起始体积？",
        "prediction": "若共同临界体积是主要控制量，实际固溶 Al 的样品中 T_d 随 V(T) 到达母体临界体积的温度而协同平移。若 Al 导致初始晶胞收缩且降温过程其它斜率相近，预计较早到达该体积。若磁异常先于体积达到阈值或等体积下显著漂移，化学键、无序或占位变化应纳入解释。单斜峰的起点须单独跟踪。",
        "basis": "Ga 与 Al 同族，名义价电子数相同。金属间化合物以晶胞、键长和化学环境检验尺度变化，不套离子半径或整数价态。Al 较轻且 3p 成键与 Ga 4p 不同，可改 Mn–配体的 p–d 杂化、面内交换与对称允许的层间耦合，也可能改 SOC 权重和 Hall 背景。Al 若只进 Ga 位不会直接稀释 Mn 3d 磁矩，若抢占磁子晶格则需测磁稀释。In 同族但尺寸和重元素效应更难与应变分开，过渡金属替换 Mn 则直接改变磁矩与 d 电子计数。既有 Mn–Ga–Al 带材的多相结果提示 MnAl 和四方相竞争，有效互溶与抗位都须核。",
        "difference": "已有快淬 Mn–Ga–Al 带材研究关注多相硬磁性。这里在相同实测 Mn、室温六方主体、匹配工艺下，追踪 V(T_d)、T_d、低温劈裂与 Hall 张量。",
        "plan": [
          "每个名义点至少两炉，使用与母体匹配的电弧熔炼和甩带/退火制度作为起点。记熔炼损失，按 WDS/EPMA 实测筛选匹配的 Mn 比与 Al；粉末和带材 XRD 同时辨别 D0₁₉、D0₂₂、MnAl，核两面及截面梯度。必要时做微区 STEM-EDS 或联合中子/XRD，加强占位约束。",
          "变温 XRD 建立 V(T) 与峰劈裂，MPMS 同温区测 T_d，PPMS 正反场测对称/反对称横纵信号。母体外加小静水压力可做独立体积方向控制，先测实际压缩率再比较。"
        ],
        "controls": [
          "纯 Mn₂.₈Ga、多相筛选用富 Al 参比、母体不同退火、母体小压力和同一组成独立拟合。固定取向、样品几何、热循环历史。Al 端元可用 Mn–Al 相资料识别竞争相，不假定与母相同构。"
        ],
        "falsifiers": [
          "结构合格样出现可重复的等体积 T_d 偏离，或压力与同方向晶胞变化的 Al 样反向响应，则压缩阈值解释不足。",
          "若两批均出现 D0₂₂/MnAl、Al 偏析、Al 和 Mn 比相关到无法区分，或不能确定一致的六方相，停止解读 Hall 或磁信号。"
        ],
        "feasibility": "甩带、箱炉、温变 XRD、WDS 与 MPMS 可完成首轮。压力原位衍射或占位实验留给通过相纯度和成分门槛的样品。",
        "risks": "实际 Al 易与 Mn/Ga 分配变化耦合。氧化、短程有序、应力和织构也可使峰位或磁滞漂移。每一项数据保留样品和测量历史。",
        "nextStep": "先复现 y=0 的 V(T) 和 T_d，再做一个低 Al 点，优先看成分图、室温相与两次独立温扫是否一致。",
        "queries": [
          "2026-12-26｜Mn3Ga Al substitution hexagonal kagome Mn3(Ga,Al) magnetoelastic Hall thesis patent",
          "2026-12-26｜Mn3Ga1-xAlx OR Mn3(Ga,Al) OR Mn3GaAl hexagonal kagome",
          "2026-12-26｜Mn-Ga-Al hexagonal D019 Hall Ga aluminium patent thesis Mn3Ga"
        ],
        "remainingChecks": [
          "开放搜索只覆盖可检索期刊、预印本及专利/学位索引线索。待补相图数据库、按作者追踪快淬合金文献引证、中文学位论文及 WIPO/CNIPA 专利检索，并复查等 Mn 含量低 Al 条件的原位变温结构。"
        ],
        "priorArt": [
          {
            "title": "Hard magnetic property of Mn-Ga-Al melt-spun ribbons",
            "url": "https://vjs.ac.vn/jst/article/view/16330",
            "overlap": "名义 Mn₆₅Ga₂₅₋ₓAl₁₀₊ₓ 快淬带同时可见 MnAl、六方和四方 Mn₃Ga。属竞争相邻近证据。",
            "access": "出版社摘要"
          },
          {
            "title": "Composition-controlled magnetoelastic instability and transport evolution in kagome antiferromagnet Mn₃₋ₓGa",
            "url": "https://arxiv.org/abs/2604.00482v2",
            "overlap": "固定无 Al，以改变 Mn/Ga 比研究晶格与输运。",
            "access": "作者稿 Methods 及图 1–5"
          },
          {
            "title": "Magnetic properties of Mn3(Ga, Al)C under high magnetic field and high pressure",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S0304885397009207",
            "overlap": "含 C 的反钙钛矿中已做低 Al 与压力对比，晶格与本候选不同。",
            "access": "出版社摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Mn–Ga–Al 快淬带及其硬磁性当作新方向",
        "url": "https://vjs.ac.vn/jst/article/view/16330",
        "reason": "已有多个组分和退火条件的相与磁性数据。"
      }
    ]
  },
  {
    "date": "2026-12-25",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-25",
    "scope": "以 Ni 取代 CeCoIn₅ 的红外、芯能级、ARPES 和电阻为母体，查固定 Ni 的低 Rh 联合取代、纯 Rh 固溶、Ce-115 端元、杂化及相关学位论文和专利。",
    "limitations": [
      "单独 Ni 或 Rh 取代已有工作。直接双取代、实际互溶与低温谱学仍待核。专利同义化合物和数据库覆盖未穷尽。"
    ],
    "ideas": [
      {
        "id": "fixed-ni-dilute-rh-cecoin5",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "固定 Ni 含量，以低 Rh 取代检验 CeCoIn₅ 的杂化与散射能否分开调控",
        "material": "Ce(Co₁₋ₓ₋ᵧNiₓRhᵧ)In₅。固定实测 Ni 接近 x=0.125；名义 Rh 的 y=0、0.02、0.05 作为筛选点。Ni/Rh 是否都占 Co 位、均匀固溶和实际 Ce 价态待核。",
        "evidenceLevel": "Miyagawa 等 arXiv:2612.40748v1 图 1–4 和附录 A–E 实读。母体 Ni 系列的芯谱 f⁰ 权重随 x 增大，同时 ARPES α 带下移。光谱没有天然正交的第二个组成变量。",
        "question": "保留相同实测 Ni、经精修确认的同一母体结构类型及相纯度时，少量 Rh 能否改变杂化指标而基本保持 Ni 引起的面内 α 带移？",
        "prediction": "若低 Rh 延续 CeRhIn₅ 一侧更局域的物理类比，固定 Ni 后，归一化 f⁰ 拟合谱重或低能杂化谱重随实测 Rh 降低，而 α 带的总体平移明显弱于只改 Ni 的序列。若其随 Rh 同向增强，或费米面先显著变化，应改用 4d 成键与能带填充的解释。",
        "basis": "Co 与 Rh 同族，先假设名义价电子计数近似而非直接做电荷补偿。Rh 4d 更扩展且 SOC 不同，位点尺度和电负性差异可改面内 M–In 键、层间 Ce–In 杂化路径和 CEF。金属间化合物不套离子半径。Rh 不直接稀释 Ce 磁矩，但会改变 RKKY、Kondo 屏蔽和转移金属上的有效局域态。低浓度是否同构、价态、位点偏好、CeIn₃ 或 Rh–In 析出和 Ni 偏析都需核实。",
        "difference": "母体及 Rh 单独取代、端元光谱已有报道。本次比较的是等实测 Ni、不同低 Rh 下光学与 Ce-3d 拟合同 ARPES/霍尔、低温电阻能否解耦。",
        "plan": [
          "先将母体、只有 Ni、只有 Rh 与双取代分炉作 In 自助熔剂筛选。每炉均取多晶片，对各片 WDS/EPMA 取面内分布、单晶 XRD 和粉末余料核相，留心 In 通量残留、低 Rh 实际摄入及相分离。",
          "室温结构合格后，先对同片比热、磁化和低温电输运测 RRR、T 线性窗口和压力可行性，再选 x 匹配者核红外、HAXPES 与 ARPES。以 CeCoIn₅、已知 CeRhIn₅ 作端元物性校验。"
        ],
        "controls": [
          "纯 CeCoIn₅、实测 x 匹配的无 Rh、Rh 单独低掺杂和既有 CeRhIn₅ 参考。各晶片方向、抛光、暴露时间和温度一致。"
        ],
        "falsifiers": [
          "若 f⁰ 谱重和杂化谱在误差内未变而只见残余阻升高，假设没有得到支持。",
          "若两炉仍不能在相同实测 Ni 下形成均匀 Rh 系，暂停解释。若 α 带跟随明显平移的同时 f⁰ 也变，不能按固定填充解释。"
        ],
        "feasibility": "助熔剂、单晶 XRD、WDS、PPMS 可做第一轮。HAXPES/ARPES 只在成分相纯度和输运对照通过后启用。",
        "risks": "Ni 与 Rh 分配系数可能相互作用，造成批内偏析。可逆结构响应和 Rh 引起的无序可能都改变谱重，需要独立反演。",
        "nextStep": "先做 x 匹配的有/无低 Rh 两组并建立 WDS 质量基线，样品合格后配对低温反射和电阻。",
        "queries": [
          "2026-12-25｜CeCoIn5 Ni Rh co-doping Ce(Co Ni Rh)In5 hybridization optical conductivity Planckian",
          "2026-12-25｜CeCoIn5 Ni Rh fixed Ni thesis heavy fermion solid solution",
          "2026-12-25｜CeCoIn5 Ni Rh heavy fermion site:patents.google.com"
        ],
        "remainingChecks": [
          "检索 Co/Rh 与 Ni 同时取代的化学式异写及学位/专利数据库；核最新版会议资料和稀 Rh 对近表面电子填充的实验。"
        ],
        "priorArt": [
          {
            "title": "Correlation between ground state and orbital anisotropy in heavy fermion materials",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4345558/",
            "overlap": "CeCoIn₅、CeRhIn₅、CeIrIn₅ 和单轴取代的电子态先例。",
            "access": "公开正文片段"
          },
          {
            "title": "Optical spectroscopy of heavy-fermion CeMIn5",
            "url": "https://doi.org/10.1103/PhysRevB.75.054523",
            "overlap": "Co、Rh、Ir 端元的光学杂化比较。",
            "access": "作者公开 PDF 片段"
          },
          {
            "title": "Daniel Mazzone 学位论文",
            "url": "https://www.research-collection.ethz.ch/bitstream/handle/20.500.11850/242634/3/DanielMazzone_29012018_final.pdf#page=59",
            "overlap": "CeCoIn₅ 的 Rh 单取代和低温相图。",
            "access": "机构公开学位论文"
          },
          {
            "title": "Effect of Cd- and Sn-doping in CeCoIn5 on the hybridization gap and f-electron amplitude studied with infrared spectroscopy",
            "url": "https://doi.org/10.1103/PhysRevB.109.125147",
            "overlap": "异价 In 位取代与光谱杂化的已有比较，可作方法控制。",
            "access": "公开摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "用单独 Rh 取代 CeCoIn₅ 调临界或比较 Ce-115 端元",
        "url": "https://doi.org/10.1103/PhysRevB.75.054523",
        "reason": "端元杂化已有光谱，纯 Rh/Co 固溶与相图也已被研究。"
      }
    ]
  },
  {
    "date": "2026-12-24",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-24",
    "scope": "查 SrRuO₃/SrTiO₃、SrTi₁₋ₓZrₓO₃、SrZrO₃ 界面，比较八面体连通、Ru 偏心、极性剖面和铁磁性，覆盖论文、预印本、专利和学位论文。",
    "limitations": [
      "已见母体界面倾转控制及钙钛矿氧配位先例。尚未完备检索含局部 Zr 的外延固溶层和专利权项。候选的可合成性、稳定性与新颖性待进一步查新。"
    ],
    "ideas": [
      {
        "id": "ru-polar-displacement-zr-interface",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "在 SrRuO₃/SrTiO₃ 的绝缘侧首层用少量 Zr 改变 Ru 偏心剖面",
        "material": "[(SrRuO₃)₁₂/(SrTiO₃)₁₃] 超晶格中，在绝缘侧两个界面各一个 B 位层作 Sr(Ti₁₋ₓZrₓ)O₃，x=0、0.05、0.10 为筛选靶值。假定六配位 Zr⁴⁺ 取代 Ti⁴⁺，Ru 侧占位和混层待测。",
        "evidenceLevel": "Haria 与 Conroy arXiv:2612.39161v1 图 1–4，正文方法和多片区位置拟合。母体实测 Ru 向内位移在第二层约 0.66 pm，首五层平均 0.41±0.05 pm；其幅值随厚度可变，倾转贡献来自结构拟合与 DFT。",
        "question": "固定基底、厚度、终止和总 Zr 时，将 Zr 放在绝缘侧首层能否改变 Ru 向内位移的剖面，同时保持金属层低温铁磁？",
        "prediction": "若少量 Zr 让邻近绝缘八面体更能承接 RuO₆ 倾转，则界面倾角平方梯度减弱，沿深度积分的向内 Ru 位移比同量 Zr 放在绝缘层中部更小。若局部键长失配产生相反梯度，位移可能不变或增加，需联合氧柱和应变剖面判断。",
        "basis": "同族 Ti⁴⁺/Zr⁴⁺ 都为 d⁰，选择 Zr 而非异价离子，可尽量保留名义电荷和 Ru 4d 磁性网络。六配位 Zr⁴⁺ 的离子尺度较大、4d 轨道通常更扩展，可改 Zr–O 键、八面体转角、层间耦合及 Ru–O–Ru 交换，位移方向由真实结构决定。Ru 4d 的 SOC 和磁矩可能间接受晶场影响，Zr 无预设磁稀释。同步核 Ru/Ti/Zr 电负性差异带来的成键和电荷转移、氧空位补偿、Zr 位点偏好、不同局域倾转对称性，以及 SrZrO₃ 富集和氧化物竞争相。",
        "difference": "既有 SrRuO₃/SrTiO₃ 已用厚度、终止或晶格失配改倾转，铪锆端元也各有工作。本次只提出在同总 Zr 与同层厚下，对比界面第一绝缘层与绝缘层中间的 Zr 放置位置，并测 Ru 位移积分和磁态。",
        "plan": [
          "用数字 PLD 或氧化物 MBE 做无 Zr、界面 Zr 和等量中心 Zr 三组，同基底、同周期、同终止。先做母体的两片复现，用 XRR、RHEED、倒空间图及 STEM-EDS/EELS 决定能否维持相干并核成分定位。",
          "用两个投影的登记 HAADF 测 Ru 偏心，再用 ABF 或 iDPC 测氧柱与面外应变。记录多片区的同口径置信区间，与电阻温变、SQUID 及互扩散图逐片对应。"
        ],
        "controls": [
          "母体、等总量中心 Zr、两档低掺杂，SrTiO₃ 和 SrZrO₃ 端元仅作结构/成分校准。保留同样热史和同等埋层厚度的空白。"
        ],
        "falsifiers": [
          "相干且实际 Zr 分布达标后，两种放置位置的 Ru 剖面相同于统计误差内，则位置敏感预测不成立。",
          "如果偏心差异只跟随 Ru 缺失、氧缺陷或不可比较的应变松弛，不能归因于倾转连通。"
        ],
        "feasibility": "外延生长、倒空间图与 SQUID 可做第一轮，亚皮米统计和氧柱成像需要共享高稳定 STEM 与重复薄片。优先测不需精确亚皮米的界面成分和相干性。",
        "risks": "低浓度 Zr 可能在一步热预算下扩散或富集，形成独立 SrZrO₃ 或粗化界面。两轮仍不能区分两种实际分布，或磁性相消失，暂停解释相应机制。",
        "nextStep": "先用同基底做两片无 Zr 母体，建立位置误差、层间错混和磁化的重复基线，再进入界面与中心 Zr 对照。",
        "queries": [
          "2026-12-24｜SrRuO3 SrTiO3 SrZrO3 superlattice polar Ru displacement isovalent Zr interface STEM",
          "2026-12-24｜SrRuO3 SrTi1-xZrxO3 superlattice Ru off-centering octahedral interface thesis patent",
          "2026-12-24｜SrRuO3 SrTiO3 SrZrO3 interface tilt structural control arXiv"
        ],
        "remainingChecks": [
          "查 Google Patents、Espacenet 的同义配方与相关专利家族，补 Sr(Ti,Zr)O₃ 稀固溶界面全文、学位论文配方和引文链。"
        ],
        "priorArt": [
          {
            "title": "Propagation Control of Octahedral Tilt in SrRuO3 via Artificial Heterostructuring",
            "url": "https://doi.org/10.1002/advs.202001643",
            "overlap": "母相超晶格用氧八面体连接调节磁响应的直接先例。",
            "access": "Wiley 摘要及公开文本段"
          },
          {
            "title": "Tuning magnetic anisotropy by interfacially engineering the oxygen coordination environment in a transition metal oxide",
            "url": "https://www.nature.com/articles/nmat4580",
            "overlap": "用相邻钙钛矿改 Ru–O–Ti 键角和磁各向异性，与本候选几何动机重合。",
            "access": "出版社摘要、图序"
          },
          {
            "title": "Noncentrosymmetric metal electrodes for ferroic devices",
            "url": "https://patents.justia.com/patent/20180040711",
            "overlap": "已覆盖极性金属电极场景和 SrRuO₃ 例，界面 Zr 组成相关权项尚待核。",
            "access": "公开专利说明书局部"
          },
          {
            "title": "Simon Divilov 学位论文",
            "url": "https://www.stonybrook.edu/commcms/grad-physics-astronomy/_theses/divilov-simon-august-2018.pdf#page=119",
            "overlap": "SrRuO₃ 铁电界面偶极及层厚、界面计量是需考虑的竞争解释。",
            "access": "机构公开学位论文第 119 页附近"
          },
          {
            "title": "Large band offset as driving force of 2-dimensional electron confinement: the case of SrTiO3/SrZrO3 interface",
            "url": "https://arxiv.org/abs/1309.4965",
            "overlap": "Ti/Zr 界面本身可改变能带对齐的计算先例。",
            "access": "arXiv 摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "泛称用异质叠层控制 SrRuO₃ 的极性或氧八面体倾角",
        "url": "https://doi.org/10.1002/advs.202001643",
        "reason": "母体界面倾转工程已实现；转为等总 Zr、不同位点布置的可证伪比较。"
      }
    ]
  },
  {
    "date": "2026-12-23",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-23",
    "scope": "核母体 Cr₅Te₈、硒取代系列、单斜多型、倾斜调制与磁阻。区分已制备的硒碲合金和本期提出的同片、同占位检验。",
    "limitations": [
      "已核先前合金和结构。没有完成组合物专利权项、学位论文完整参考链与全部数据库检索。新颖性、低浓度单斜稳定性和可合成性均待核。"
    ],
    "ideas": [
      {
        "id": "cr5te8-se-site-locked-mr",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 4,
        "title": "在单斜 Cr₅(Te₁₋ₓSeₓ)₈ 中固定插层 Cr 占位，检验倾斜调制与磁阻是否同步",
        "material": "名义 Cr₅(Te₁₋ₓSeₓ)₈，设置 x=0、0.01、0.03 的初始筛选点。以衍射核保留 C2/m 和匹配的 Cr4/Cr7 占位。假定 Se²⁻ 替代 Te²⁻，不同 Te 位点的占比未知。",
        "evidenceLevel": "Vaninger 等 arXiv:2612.33566v1 已读正文图 1–4 及内嵌 SI。170 K 的磁性卫星峰、80 K 基线和拟三方索引来自中子实测，Cr4/Cr7 占位来自考虑孪晶的精修，比较用的磁阻轨迹来自已发表前文。",
        "question": "在 Cr 占位、厚度和同一载流方向匹配后，Se 微量取代能否系统改变消除倾斜卫星所需磁场，并使负磁阻随之移动？",
        "prediction": "若缩短部分间层键程有利于共线交换，扣除背景的 (2 0 ±1/3) 卫星峰应随实际 x 更早被场抑制，同片负磁阻峰值场随之降低。若 SOC、键角或杂质散射主导，趋势可反向或磁阻与卫星解耦。",
        "basis": "Te 与 Se 同族，在匹配配位、名义二价阴离子的比较下 Se 的尺度更小、4p 更局域且 SOC 一般弱于 Te 5p，局域 Cr–X 键、键角及层距因而可变。选 Se 以保留 Cr 3d 磁性网络和名义电子计数。S 的配位跨度和失配更强，Cr 位掺杂则会直接稀释或改变 3d/4d/5d 磁交换。Cr–Cr 直接交换、Cr–X–Cr 路径、位点优先、Cr 迁移、化学无序、磁矩变化和实际电荷转移均需独立测量。竞争相包括三方 Cr₅Te₈、Cr–Se 相及层间混相。",
        "difference": "已知 Cr₅Te₈₋ₓSeₓ 制备及多型演化从候选原创内容中排除。拟检验的是在单斜相并固定插层占位和近似载流条件时，倾斜峰与磁阻是否在同一样品、同一场历史下共同漂移。",
        "plan": [
          "用同一原料批次制备母体和两个低 Se 名义浓度。预先筛选同相切片。定量实际 Se、Te、Cr 和成分分布，用孪晶解析单晶 XRD 与 WDS 联合排查相分离和不同 Cr 占位。",
          "先做常规磁化、同几何四探针和热史配对，再在有足够体积的样品上申请同载荷中子衍射。记录卫星峰积分强度与主峰归一，比较上下扫和多温度。压力或位错导致的键长变化用不掺杂温和弹性应变对照。"
        ],
        "controls": [
          "母相 x=0 的不同批、低 Se 两点、零掺杂同热史和同厚度；用已知三方多型及硒富相衍射图谱作为相鉴别参考，不预设高硒端元同构。"
        ],
        "falsifiers": [
          "若在统计误差外只有磁阻改变而卫星场响应不动，交换调制同步假说不成立。",
          "若卫星变化完全随 Cr7 补占或三方比例变动，应停止把它归因于 Se 的局域配位。"
        ],
        "feasibility": "已有单晶衍射、WDS 和低温磁输运可做第一轮。只有在母体及低 Se 相的晶量、Cr 占位和磁阻均通过匹配后进入中子机时。",
        "risks": "该组成可能在相关温程下只形成三方多型或分相，实际位点和占比可受热史支配。两轮未能获得可配对的单斜相，暂停进行机制归因。",
        "nextStep": "先复测母体同片磁阻窗口和低场回线，再筛查实际 Se 水平与 C2/m 占位，决定是否需要高分辨中子。",
        "queries": [
          "2026-12-23｜Cr5Te8 Cr5Te8-xSex solid solution monoclinic neutron canting magnetoresistance Bensch Part II",
          "2026-12-23｜Cr5Te8 selenium magnetoresistance patent thesis chromium telluride",
          "2026-12-23｜Cr(Te,Se) layered chromium vacancy anisotropy magnetoresistance arxiv"
        ],
        "remainingChecks": [
          "补硒含量与磁性全组成图、相应专利数据库同义命名和权项，以及是否已有在同片同步记录卫星和电输运的工作。"
        ],
        "priorArt": [
          {
            "title": "Substitution of selenium into chromium telluride series, part I",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S0022459604002762",
            "overlap": "考察硒碲富集与三方竞争相，需查全组成及实验报告。",
            "access": "出版社题录和摘要"
          },
          {
            "title": "Magnetic properties and low temperature X-ray studies of the weak ferromagnetic monoclinic and trigonal chromium tellurides Cr5Te8",
            "url": "https://doi.org/10.1016/j.jssc.2003.09.041",
            "overlap": "母体单斜/三方和 Cr 成分敏感性已有磁性与衍射实验。",
            "access": "出版社正文片段及摘要"
          },
          {
            "title": "Diana Benea 学位论文",
            "url": "https://edoc.ub.uni-muenchen.de/4453/1/Benea_Diana.pdf",
            "overlap": "公开第 134、139 页线索确认硒合金路线与占位、多型风险。",
            "access": "机构公开学位论文"
          },
          {
            "title": "Peculiar magnetic and magneto-transport properties in a non-centrosymmetric self-intercalated van der Waals ferromagnet Cr5Te8",
            "url": "https://arxiv.org/abs/2404.03391",
            "overlap": "是三方分支的磁输运比较，可用于筛除结构混淆。",
            "access": "arXiv 摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把硒取代 Cr₅Te₈ 或存在 Cr–Te–Se 合金作为原创候选",
        "url": "https://edoc.ub.uni-muenchen.de/4453/1/Benea_Diana.pdf",
        "reason": "文献已经直接披露硒取代系列制备，改为在占位约束下检验耦合关系。"
      }
    ]
  },
  {
    "date": "2026-12-22",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-22",
    "scope": "检索日刊母体、低掺 S/Se 合金、周缘富集、1T′→2H 动力学。查论文、预印本、专利说明书和学位记录。",
    "limitations": [
      "均匀合金明确已有工作。沿边等剂量对照、权项与引文链待补。候选结构的制备、稳定性和新颖性待确认。"
    ],
    "ideas": [
      {
        "id": "mosse-rim-1t-prime-retention",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "用硒富集边缘的 1T′-MoS₂₋ₓSeₓ 圆片检验回相起点",
        "material": "整体低 Se 的 1T′-MoS₂₋ₓSeₓ 纳米片。中心硫富集，周缘具有可定量 Se 梯度，假定 Se²⁻ 占 S²⁻ 位。面内位置、层间偏置及空位待测。",
        "evidenceLevel": "本期 Zhang 等 10.1021/acsami.6c21385 只读摘要，报告圆盘、3–4 nm 与 1T′。历史旁证为 Nature Materials 公开正文图2及 Methods，其中常规化学剥片部分近边缘有 2H 特征。",
        "question": "匹配总 Se、初始相比例和片厚后，周缘富 Se 片是否比均匀低 Se 更明显地延后边缘 2H 形核或相界内移？",
        "prediction": "若边缘回相经局域滑移形核且该组成提高其动力学代价，富边组会先改变边缘转变时间和位置，再改变全片初期相分数。若相变位置与缺陷和氧分布关联更强，或均匀样有相同延迟，应纳入平均键环境和表面化学效应。",
        "basis": "S/Se 同族等价置换大体保持名义 Mo⁴⁺ 4d² 计数；同配位下 Se 更大、更易极化，4p 较扩展，可能改变 Mo–X 键与局部应变、层间滑移和配体 SOC。该设计不稀释 Mo 位且不假设新增磁矩。与 Te 相比 Se 的尺寸和轨道改变相对温和。空位、原有添加剂残留、重堆叠会改变配位和电子数。需核 Janus 垂直偏置、2H、MoSe₂ 析出及富 Se 相分离。",
        "difference": "混合硫属和边缘相关稳定化已有先例。此处用相同全片 Se 总量的均匀与富边样，在同片追踪相变首个空间位置和时间。",
        "plan": [
          "制纯母体、均匀低 Se 与周缘低量硒化的筛选片。用位置掩膜或边缘优先处理做小样。母文具体温程待核。用 AFM、纳米 XRF 或 STEM-EDS 定量实际总 Se 和面内分布，再用衍射确认起始相。",
          "固定厚度与表面环境，定时低功率拉曼定位同片相区，并用独立低剂量电子衍射片校验。统一温度与氧湿度、保留惰性环境和探针空白。随后关联片电阻与同面积界面阻抗。"
        ],
        "controls": [
          "纯母体、周缘富 Se、等量均匀 Se、无 Se 的同热历史样品。MoSe₂ 和 2H-MoS₂ 用作相和化学参考。"
        ],
        "falsifiers": [
          "在起始比例、厚度和实际总 Se 匹配时，富边组与均匀组的形核分布和时间相同于误差内，则延迟假说未获支持。",
          "若 Se 富集来自附着颗粒或垂直 Janus 层，停止归因于面内硫属梯度。"
        ],
        "feasibility": "先用 AFM、低功率 Raman 和电子衍射确定纯片的可重复成核位置。边缘窄于光斑时需共享纳米化学和局域衍射装置。",
        "risks": "电子束和激光都可能诱导回相，周缘处理还可能引入额外空位。若两轮无法得到等总量且初始相可配对的样品，暂缓解释物性。",
        "nextStep": "复现纯母片的边缘与片内成核统计。并行用一组掩膜小样验证能否做出可分辨的实际硒梯度。",
        "queries": [
          "2026-12-22｜1T prime MoS2-xSex MoSSe selenium enriched edge rim lateral gradient 2H nucleation Raman",
          "2026-12-22｜MoS2 Se edge 1T phase retention uniform alloy thesis patent",
          "2026-12-22｜1T MoSSe hydrothermal ambient phase stability arXiv dibenzyl disulfide"
        ],
        "remainingChecks": [
          "补 WO2026237626A1 的权项和家族、2021 合金全文中的侧向定量数据、ACS 母文与 SI。核是否已有同总量的边缘/均匀成核对照。"
        ],
        "priorArt": [
          {
            "title": "Scalable manufacture of nearly pure-phase metallic MoS2 nanosheets",
            "url": "https://publications.diamond.ac.uk/pubman/downloadpublicationdocument?publicationDocumentId=14537",
            "overlap": "图2比较两类剥片的拉曼相区，常规剥片的部分边缘及内部可见 2H 特征。",
            "access": "机构公开 PDF 图2、Methods"
          },
          {
            "title": "High Stability of 1T-Phase MoS2xSe2(1–x) Monolayers Under Ambient Conditions",
            "url": "https://doi.org/10.1021/acs.jpcc.1c00212",
            "overlap": "均匀 S/Se 合金的相稳定性已测。",
            "access": "公开摘要"
          },
          {
            "title": "Phase selective hydrothermal synthesis of 1T MoS2 and Janus 1T MoSSe for the hydrogen evolution reaction",
            "url": "https://doi.org/10.1039/D5MA00395D",
            "overlap": "水热 1T 硫化物及垂直 Janus 硫硒化物已有先例。",
            "access": "公开摘要与正文片段"
          },
          {
            "title": "High-purity metastable 1T′-phase nanosheets for sustainable noble metal recovery and catalytic composite synthesis",
            "url": "https://eureka.patsnap.com/patent/WO2026237626A1",
            "overlap": "公开了边缘、缺陷稳定 1T′ 及混合硫属的部分实施方式。",
            "access": "公开专利说明书片段"
          },
          {
            "title": "Investigation on 1T to 2H Phase Transition of Molybdenum Disulfied Nanosheets",
            "url": "https://digitalcommons.memphis.edu/etd/1629/",
            "overlap": "空气和真空的热回相均有实验，支持严格配对氧环境。",
            "access": "学位题录和摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把均匀 S/Se 合金提高 1T 稳定性本身当作本站预测",
        "url": "https://doi.org/10.1021/acs.jpcc.1c00212",
        "reason": "组成和相稳定性已实测，改为固定总量的空间分布对照。"
      }
    ]
  },
  {
    "date": "2026-12-21",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-21",
    "scope": "2026-12-21｜ZrTe3-xSx ZrTe2.985S0.015 sulfur substitution tritelluride charge density wave thesis。2026-12-21｜ZrTe3 ZrS3 sulfur doping superconductivity patent arXiv。2026-12-21｜zirconium trichalcogenide selenium sulfur ZrTe3 alloy CDW superconductivity thermal transport",
    "limitations": [
      "Se 取代已有充分先例，稀 S 位点、单相生长和新颖性均待核。"
    ],
    "ideas": [
      {
        "id": "zrte3-dilute-s-chain",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "用 ZrTe₃ 的稀 S 系列区分跨链连通与电荷密度波整体减弱",
        "material": "ZrTe₃₋ᵧSᵧ，S 名义替代 Te 位，位点 Te1/Te2/Te3 及局部电荷转移均待确认。以两档低名义 y 作为筛选。",
        "evidenceLevel": "已读 arXiv:2612.30730v1 图1–5及 Experimental Section。同片屏蔽和超快反射同时保留 CDW 振幅模，Se 链位依 STM 与计算支持。",
        "question": "实际含量相近的稀 S、稀 Se 取代样中，低场屏蔽增强是否出现在 CDW 相关长度和热容跃迁改变之前？",
        "prediction": "若局部链间连通性先增强，稀 S 的屏蔽可能在相同热容起始、近似保持 CDW 波矢时先增强。若 S 引入更强散射导致 CDW 卫星峰展宽且屏蔽下降，则所用幅度的化学扰动破坏连通。",
        "basis": "名义等价的硫族替换大体保持电子计数。与 Se 相比 S 更小、较具电负性且 3p 比 Te 5p 更局域，可能较明显地改变链键长、Te2–Te3 的键角、化学压力、层间重叠和配体 SOC。Zr 为 4d 元素，非磁性替换不引入磁性 3d 稀释。混合价态与缺硫/缺碲的电荷补偿仍须测。S 是否优先进入链面、聚集或形成 ZrSₓ 有待检验。S 用于加大配体差异，Se 保持阳性参照，Hf 只作为金属位几何近邻。",
        "difference": "Se 取代已发表，本期预印本也已测试稀 Se。此处用 S／Se 实际含量配对，以同批的 CDW 相关长度、元素占位、屏蔽和热容检验连通假设。",
        "plan": [
          "根据母相 CVT 可用路线制母相、Se 参照与两档稀 S。先量粉末/单晶衍射、WDS 截面实际 S 与缺陷和杂相，低浓度加局域谱。",
          "用同片或同一有坐标的晶片段做低场磁化、热容及衍射 CDW 卫星峰。再量面内两方向输运和拉曼。先无参数比较起始顺序，再做相干模型。"
        ],
        "controls": [
          "ZrTe₃、实测稀 Se 约同原子分数、两炉稀 S、成分一致时的厚度与退磁对照。ZrS₃ 只作竞争相/端元参考。"
        ],
        "falsifiers": [
          "屏蔽、热容和光谱隙一同提高且没有连通与热容起始的可重复分离，则本次数据不支持连通变化先发生。",
          "若两炉实际 S 不可量、相分离或位点主在顶部而非链，暂停链位类比。"
        ],
        "feasibility": "先依赖 CVT、WDS、XRD、低温热容与磁化。只有能确认低含量单相才安排低温同步辐射与原子分辨谱。",
        "risks": "源挥发率与输运行为不同，可能析出 Zr 硫化物、产生空位或出现富 S 尾端。不要按名义浓度画物性相图。",
        "nextStep": "先做母体与一档文献 Se 对照，把热容和磁化归一化。并行制一炉低 S 做面扫和截面相纯筛选。",
        "queries": [
          "2026-12-21｜ZrTe3-xSx ZrTe2.985S0.015 sulfur substitution tritelluride charge density wave thesis",
          "2026-12-21｜ZrTe3 ZrS3 sulfur doping superconductivity patent arXiv",
          "2026-12-21｜zirconium trichalcogenide selenium sulfur ZrTe3 alloy CDW superconductivity thermal transport"
        ],
        "remainingChecks": [
          "补查专利族、相图数据库、S 低固溶的异名论文、近邻晶体合成及完整学位资料。"
        ],
        "priorArt": [
          {
            "title": "Superconductivity and Charge Density Wave in ZrTe₃₋ₓSeₓ",
            "url": "https://doi.org/10.1038/srep26974",
            "overlap": "已实测 Se 组成系列、CDW 与超导。",
            "access": "公开期刊正文"
          },
          {
            "title": "Thermal transport and mixed valence in ZrTe₃ doped with Hf and Se",
            "url": "https://arxiv.org/abs/2202.13438",
            "overlap": "金属位 Hf 与配体位 Se 的不同效应及混合价线索。",
            "access": "公开摘要与 PDF 摘录"
          },
          {
            "title": "Femtosecond electron and lattice dynamics in the quasi-1D transition metal trichalcogenide ZrTe3",
            "url": "https://www.politesi.polimi.it/handle/10589/201354",
            "overlap": "母体超快电子及晶格动力学的学位工作。",
            "access": "公开学位元数据与摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Se 取代 ZrTe₃ 本身作为新方向",
        "url": "https://doi.org/10.1038/srep26974",
        "reason": "直接工作已有发表，改为受控、可证伪的比较。"
      }
    ]
  },
  {
    "date": "2026-12-20",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-21",
    "scope": "2026-12-21｜Cr2O3 Ga doping Cr2-xGaxO3 magnetoelectric electric field memories paramagnetic。2026-12-21｜chromia gallium antiferromagnetic surface domain memory patent thesis arxiv。2026-12-21｜Ga doped Cr2O3 magnetoelectric corundum Ga delta layer",
    "limitations": [
      "Ga 掺杂已有报道，高温分步写入、等剂量深度对照和权利项仍待核。"
    ],
    "ideas": [
      {
        "id": "chromia-ga-layer-depth",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "把稀 Ga 层放在 Cr₂O₃ 界面或内部，检验顺磁态写入的电偏置来自哪里",
        "material": "沿 [0001] 的 Cr₂O₃／(Cr₁₋ₓGaₓ)₂O₃ 同结构叠层。假定 Ga³⁺ 位于 Cr³⁺ 八面体位。实际分布和占位待核。",
        "evidenceLevel": "已读 12 月 20 日期刊正文图1–4、Methods 与 SI S1–S5，并与 arXiv v1 对照。体单晶中预写电场后短接仍能改变随后的磁冷状态。Ga 掺杂刚玉型样品已有公开报道。",
        "question": "在总 Ga 剂量相同的外延片上，稀 Ga 层紧贴电极或埋入膜中，是否会不同地改变写场偏置与等待弛豫？",
        "prediction": "若偏置主要由母体靠近电极的可逆极性结构产生，改变界面层应更显著地改变相界偏移和短接后的衰减曲线。若在匹配低温有序度与泄漏后埋层效应相当，则需把体陷阱或跨膜应力纳入模型。",
        "basis": "Ga³⁺ 与 Cr³⁺ 同价。六配位尺寸相近，Ga³⁺ 闭壳层、可保留名义电荷中性并稀释磁交换。与较小 Al³⁺ 相比，可设计成减小平均化学压力变化的实验变量，局部 Ga–O 键和界面偶极仍可变。Cr 3d 自旋位减小之后会改变磁关联，Ga 自身不引入未充满磁性 d 壳。两层刚玉外延中应变、氧缺陷、电极注入及开关位点偏好均需核实。均匀低掺杂在本题只作对照，母体相应尽可能保留。",
        "difference": "已有 Ga 掺杂 α-Cr₂O₃ 的结构、磁性和非线性 I–V。这里操纵等剂量 Ga 的深度分布，并复查高温写电、短接、磁冷读出的相界与弛豫。",
        "plan": [
          "同衬底同炉沉积未掺杂参考、靠电极稀 Ga 层和埋在膜中的等剂量 Ga 层，统一总厚度、氧条件和接触。用 XRD/RSM、截面 STEM-EELS 或 SIMS 查相、应变、实际 Ga 梯度。",
          "以各样品实测 TN 设同一相对写入温度，短接后扫等待时间，用 ±E 写入与仅磁冷读出。测漏电、电荷释放、磁电饱和参照和小场补偿点。"
        ],
        "controls": [
          "母相、等 Ga 总剂量的两种深度、均匀稀 Ga 片。保持同电极并另作一组接触金属对照。Ga₂O₃ 端元只作为结构和相析出参考。"
        ],
        "falsifiers": [
          "界面层和埋层偏置变化在重复实验中相同，且与漏电同步，表面局部结构主导的预测未获支持。",
          "若 Ga 深度不可分或相纯与磁电读出不能配对，暂停位置归因。"
        ],
        "feasibility": "先在已有氧化物 PLD 或 MBE 平台验证同厚度母膜的双支读出。掺杂源、SIMS 和低漏电高温夹具是前期条件。",
        "risks": "Ga 扩散可能抹平深度差，磁稀释与氧空位均可改变 TN。若两轮不能配对厚度、实际成分和饱和读出，停止拟合位置效应。",
        "nextStep": "先做一对母相薄膜量 TN、漏电和传统磁电冷却分支，再做靠近界面与埋层的等剂量样品。",
        "queries": [
          "2026-12-21｜Cr2O3 Ga doping Cr2-xGaxO3 magnetoelectric electric field memories paramagnetic",
          "2026-12-21｜chromia gallium antiferromagnetic surface domain memory patent thesis arxiv",
          "2026-12-21｜Ga doped Cr2O3 magnetoelectric corundum Ga delta layer"
        ],
        "remainingChecks": [
          "逐条查专利族及权利项，补查 Ga 深度剖面和高温电写同一流程的引文链。"
        ],
        "priorArt": [
          {
            "title": "Doping of Ga in antiferromagnetic semiconductor α-Cr2O3 and its effects on magnetic and electronic properties",
            "url": "https://doi.org/10.1016/j.jmmm.2017.01.075",
            "overlap": "已有 Ga 固溶、磁稀释和电学双稳性。",
            "access": "出版社公开摘要"
          },
          {
            "title": "Voltage-Controlled Magnetization in Chromia-Based Magnetic Heterostructures",
            "url": "https://digitalcommons.unl.edu/dissertations/AAI28713372/",
            "overlap": "Cr₂O₃ 边界磁化及电控反铁磁畴。",
            "access": "公开学位论文摘要"
          },
          {
            "title": "On the sign of the linear magnetoelectric coefficient in Cr₂O₃",
            "url": "https://arxiv.org/abs/2309.02095",
            "overlap": "磁电系数的符号标定与畴方向。",
            "access": "公开预印本摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Ga 掺杂刚玉 Cr₂O₃ 本身作为新材料",
        "url": "https://doi.org/10.1016/j.jmmm.2017.01.075",
        "reason": "直接工作已有发表，改为受控、可证伪的比较。"
      }
    ]
  },
  {
    "date": "2026-12-18",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-18",
    "scope": "以 VOCl、VOBr、vanadium oxychloride/oxybromide 及取代系列检索论文、预印本、专利网页和学位机构仓储。查 Raman 偏振切换与电子共振的近邻材料。",
    "limitations": [
      "目前读到了公开学术元数据和部分正文、预印本、专利信息与论文摘要。全文引文链、异名专利族和无机相数据库仍需核对。候选的新颖性、稳定性与可合成性尚未确认。"
    ],
    "ideas": [
      {
        "id": "vocl-br-raman-resonance",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 7,
        "title": "用低量 Br 替换 VOCl 中的 Cl，检验两条声子的偏振切换是否同步移动",
        "material": "VOCl₁₋ₓBrₓ。名义 V³⁺/O²⁻、Cl⁻/Br⁻ 等价替换，首轮以母体和两档低含量为筛选点。Br 实际位点、成分均匀性和溶解度都待量。",
        "evidenceLevel": "母文 2612.28527v1 图1–4、Experimental 与 SI 可读。两种 A_g 模在不同激发区间改变主偏振，A₂g 主方向保持。混合卤代钒氧化物的分子与理论文献是近邻，层状混卤相待确定。",
        "question": "在同属 VOCl 母相、实际 Br 含量不同的样品中，两种 A_g 模的偏振等强点是否随偏振吸收特征一起移动？",
        "prediction": "若 Br 进入母相卤位并且卤素 p 与 V 3d 杂化使关键光学共振红移，则与该共振耦合的一条或两条模式的偏振等强点应移向较低能量。若只有声子频率下移且等强能量和吸收肩峰不动，质量与局部力常数更可能主导。两条模式各自的响应强度与漂移大小均开放。",
        "basis": "同族等价替换保留名义 V³⁺ 的 3d² 计数。相同配位下 Br⁻ 较大且更可极化，场景是 VO₄X₂ 八面体中的轴向配体变化，可能改 V–X 键长、层间距和 V–O–V 几何。Br 较弱的电负性与较扩展 4p 轨道可改变跃迁矩阵元，配体 SOC 也可能更强，应结合吸收和磁各向异性验证。母体室温 Pmmn、低温 P2/n。V 位保留意味着无直接磁稀释，但交换、局部卤素空位与氧补偿仍可改变转变。Br 作为相对于 F 的可极化扩展、相对于 I 的较温和配体变化，适合低比例筛选。该类比无法确认端元层状 VOBr，需注意 V 价态、卤氧化物竞争和分相。",
        "difference": "母相已报道离散激发能下的模式选择性偏振切换。本提案在实测低量 Br、偏振吸收与连续光子能量扫之间做同片配对，并用未切换的 A₂g 控制偏振标定。",
        "plan": [
          "先用同一母相路线分炉做纯 VOCl 和两档名义低 Br。沿运输方向分区留样。PXRD 和单晶衍射核母结构，WDS 沿面内与截面检查 Cl/Br，必要时以 XAS 或 XPS 对照 V 价态、氧缺陷与竞争相。",
          "按相同晶向、厚度和激光功率做多能偏振 Raman 及反射/透射吸收。用 A₂g 与基准晶体校准能量改变时的偏振器件。先测顺磁态，再测相同低温，并在两独立批次检验 A₁g/A₃g 的等强能量。"
        ],
        "controls": [
          "母体 x=0、两档独立实测低 x、同炉不同取样位置。端元 VOBr 只有确认层状结构与计量后才进入结构对照。另以纯母体同温小应变对照分开化学压力与局部键变化。"
        ],
        "falsifiers": [
          "如果吸收峰稳健红移，而已分辨两个偏振等强点始终在误差内不动，红移带动 Raman 偏振切换的假说未获支持。",
          "若新峰伴随卤素偏析或相变，停止同相合金的机制比较。若切换信号跟随入射校准误差，先重做偏振对照。"
        ],
        "feasibility": "首轮依赖本组具备的可控晶体生长、XRD、WDS 和多激发 Raman。优先筛选确认单相和实际含量的薄片，能量连续扫描需要可调谐光源，先用已验证的离散激发线夹定等强区间。",
        "risks": "可能出现挥发物损失、元素位点偏离、亚表面富 Br、随机无序展宽和竞争卤氧相。两批均无单相或实际 Br 低于可定量范围时，暂停增加掺量与光谱机理拟合。",
        "nextStep": "先复现纯 VOCl 在三个激发能区间的两次切换。完成一批低 Br 样品的相和定量成分筛选后，对同片做吸收和偏振 Raman。",
        "queries": [
          "2026-12-18｜VOCl VOBr VOCl1-xBrx vanadium oxyhalide bromine substitution solid solution Raman thesis",
          "2026-12-18｜vanadium oxychloride vanadium oxybromide VOCl VOBr layered crystal patent",
          "2026-12-18｜VOCl thickness polarization Raman optical anisotropy x Br mixed halide arXiv",
          "2026-12-18｜VOCl vanadium oxychloride Raman thesis van der Waals magnet spectroscopy"
        ],
        "remainingChecks": [
          "核专利异名与同族权利项、ICSD/COD 结构和 VOBr 端元活性、论文全文的引文及化学输运混卤条件。"
        ],
        "priorArt": [
          {
            "title": "In-plane optical anisotropy of two-dimensional VOCl single crystal with weak interlayer interaction",
            "url": "https://doi.org/10.1088/1674-1056/ac7555",
            "overlap": "VOCl 母体的偏振和温厚依赖对照。",
            "access": "期刊公开摘要"
          },
          {
            "title": "Structure and Vibrational Properties of Oxohalides of Vanadium",
            "url": "https://doi.org/10.1021/ic8022562",
            "overlap": "计算讨论 VOBr 和混卤氧钒分子，提供配体与振动的近邻。",
            "access": "出版社摘要与可见行"
          },
          {
            "title": "The Raman spectra of the vanadium oxytrihalides in the vapour, dissolved, and solid states, and of the mixed oxytrihalides",
            "url": "https://doi.org/10.1039/DT9720002429",
            "overlap": "混卤 VOCl₂Br、VOClBr₂ 在液体体系已有 Raman 归属。",
            "access": "期刊公开摘要"
          },
          {
            "title": "Layer by Layer: Exploring the Potential of Two-Dimensional Vanadium-Doped Chromium Oxychloride for Chemical Exfoliation",
            "url": "https://theses-dissertations.princeton.edu/items/b0ba7b10-3974-46c6-a04a-ca25e92c3bfa",
            "overlap": "层状氧卤物的金属位掺杂学位论文，提供实际计量与结构核验近邻。",
            "access": "机构仓储摘要"
          },
          {
            "title": "Manufacture of vanadium oxychloride",
            "url": "https://patents.google.com/patent/JPS5520210A/en",
            "overlap": "检索中的氧氯化钒工艺异名，需依化学计量确认权利项。",
            "access": "公开专利记录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将混卤氧三卤化钒的 Raman 本身当作研究设想",
        "url": "https://doi.org/10.1039/DT9720002429",
        "reason": "两种混卤分子的 Raman 已有实测归属。当前设想限定于层状 V³⁺ 氧单卤母相及激发能切换。"
      }
    ]
  },
  {
    "date": "2026-12-17",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-17",
    "scope": "查 CrSBr 低氯同位替换的固溶先例、双栅磁输运、磁振子场标，以及卤素替换论文、预印本、专利和学位资料。",
    "limitations": [
      "低 Cl 固溶已有先例。当前需要查清同厚度、同密度双栅磁阻符号边界和独立磁谱联测的直接报道，尚未确认该试验组合的新颖性。"
    ],
    "ideas": [
      {
        "id": "crsbrcl-gate-sign-boundary",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "少量 Cl 替代 Br 后，用双栅磁阻相图分开交换和散射变化",
        "material": "CrSBr₁₋ₓClₓ，假定 Cl⁻ 在 Br⁻ 位，Cr³⁺/S²⁻ 名义计数不变。实际 x 以衍射与定量成分为准。可从 x≈0、0.1 及相邻低含量试样起步。",
        "evidenceLevel": "今日 Soliman 等期刊正文图1–6及 SI 的 SQUID、D/n 变换和电路表已读。Telford 等在 Cl 固溶中实测结构及磁性。近期合金磁光论文和 LNCMI 报告给出低氯到高氯的磁场、激子先例。",
        "question": "低 Cl、A 型反铁磁结构仍在时，硬轴场下沿 a 轴的磁阻零线如何随 x 变化？同片磁谱和易轴翻转场能否将层间交换改变与层内磁振子散射改变分开？",
        "prediction": "先检验低量 Cl 使易轴对齐所需场降低这一有条件趋势。若独立磁化证实层间对齐场下移，则层间分量主导的负磁阻起始也应在相同厚度、固定 n 与 D 时移向更低场。把硬轴比较移到相同磁化分数后，若 a 轴零磁阻 D 仍随 x 漂移且跟随磁振子谱变化，则支持额外的层内贡献。D 漂移符号保持开放。",
        "basis": "同价替换不直接稀释 Cr 3d 磁矩，但 Cl 在同配位下较小、相对更具电负性，降低部分 Cr–配体键的共价程度，并改变 Cr–X–Cr 与 Cr–S–Cr 的角度。Pmmn 合金已有报道，层间堆叠和易轴仍需低 x 独立确认。Cl 的较弱配体 SOC、较小尺寸、不同杂化和无序会共同影响层间耦合与磁振子谱，不能用离子半径单独预判效应。S 位、Cr 计量和卤素空位要分别量，避免电荷补偿假象。I 的 SOC 更强，但同类 CVT 合成有失败报告，10% I 只在会议线索见到，首轮优先可复现的 Cl 母体系。",
        "difference": "合金生长、磁化、磁光以及纯 CrSBr 双栅磁振子都已有先例。这里测试两晶轴、定 n 扫 D、定磁化分数比较，并把磁阻零线与同批磁谱对齐。",
        "plan": [
          "以本组现有母相及文献已验证的低氯合金路线准备至少两炉。量大晶粒 WDS/EDS 及单晶衍射，检查晶体中 Cl/Br 的实际值、卤素亏缺和位置。",
          "在相同封装、晶轴、厚度区间和接触面制样。AFM/偏振 Raman 核厚和方向，三轴磁化先确认保留 A 型反铁磁信号，再做三个磁场方向及 I∥a/b 的正反扫。",
          "用双栅电荷校验和独立磁谱交叉比较 D 零线及易轴翻转场。盲法重复至少在 x=0 的两个厚度样和低氯独立批次各找可对应曲线。"
        ],
        "controls": [
          "母体 x=0、实测接近 x=0.1 的单相低氯及邻近低含量。已有较高氯相只作磁结构变化比较，避免跨相硬拟合。同厚度母体可加小压力作为几何参照。"
        ],
        "falsifiers": [
          "若独立磁化表明翻转场明显下移但负磁阻起始不动，层间交换决定起始的位置这一假说未获支持。",
          "若原始零线漂移随电容、接触方向或漏电变化且定磁化分数后消失，优先归于注入、密度或陷阱。若固溶相已经丢失 A 型反铁磁结构，暂停与母相同机制比较。"
        ],
        "feasibility": "首轮需要可控单晶来源、衍射成分表征、现有低温三轴磁输运与双栅制样能力。磁谱可共享低频 Raman 或磁共振，先在尺寸可行的片上做配对。",
        "risks": "Cl 实际比例常低于名义比例。竞争相、相分离或局部位点偏析会使输运权重变化。若两炉不能复现相纯和实测成分，或母体没有重现符号翻转，先停 D 相图机制拟合。",
        "nextStep": "先以纯母体和一项已验证低氯量各做两片同厚度器件，检查易轴翻转场与沿 a 轴的定 n 栅图映射。",
        "queries": [
          "2026-12-17｜CrSBr1-xClx chlorine alloy dual gate magnetoresistance displacement field magnon spin filtering",
          "2026-12-17｜CrSBrCl dual-gate device magnetoresistance displacement field arxiv thesis",
          "2026-12-17｜site:patents.google.com CrSBr CrSBrCl chlorine bromine magnetoresistance dual gate",
          "2026-12-17｜CrSBr1-xIx chromium sulfohalide iodine substitution alloy"
        ],
        "remainingChecks": [
          "专利族、低氯 FET 会议后续稿、完整学位论文及厂刊参考引证待逐一复核。"
        ],
        "priorArt": [
          {
            "title": "Designing Magnetic Properties in CrSBr through Hydrostatic Pressure and Ligand Substitution",
            "url": "https://doi.org/10.1002/apxr.202300036",
            "overlap": "Cl 取代 Br 的合成、磁化与结构已有先例，并报告高比例成相边界。",
            "access": "公开正文"
          },
          {
            "title": "Tunable Magneto-Excitonic Coupling in an Alloyed van der Waals Antiferromagnet",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13859088/",
            "overlap": "氯合金的强场磁光与模型，提供激子和磁场标度近邻。",
            "access": "公开全文"
          },
          {
            "title": "Tunable magnons in a dual-gated 2D antiferromagnet",
            "url": "https://doi.org/10.1038/s41467-026-74067-z",
            "overlap": "纯 CrSBr 的双栅磁振子及光谱电容验证，需与本期母文的输运对照合用。",
            "access": "公开正文片段"
          },
          {
            "title": "Defektinduzierter magnetischer Phasenübergang in CrSBr",
            "url": "https://tud.qucosa.de/en/landing-page/https%3A%2F%2Ftud.qucosa.de%2Fapi%2Fqucosa%253A104632%2Fmets/",
            "overlap": "离子辐照缺陷改变层间磁性，提示合金无序控制。",
            "access": "公开学位论文摘要和目录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 CrSBr₁₋ₓClₓ 固溶本身作为新材料",
        "url": "https://doi.org/10.1002/apxr.202300036",
        "reason": "已有固溶合成与磁性，转为低氯样品的双栅联测假设。"
      },
      {
        "title": "把稀量 I 替换直接视为可用的单相材料",
        "url": "https://jaszowiec.edu.pl/abs/MoPA25.pdf",
        "reason": "已有会议 I 样品磁光线索，另有 CVT 失败报告。方法与位点有待核验。"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-16",
    "scope": "查询近零扭角的双层 Mo–W–Se 合金、受控晶格失配和滑移极化。查论文、预印本、公开专利及学位仓储。",
    "limitations": [
      "仅核公开可见结果，具体结构的新颖性、实际稳定性、互溶性与可合成性待确认。"
    ],
    "ideas": [
      {
        "id": "common-composition-wmose2",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "固定晶格失配后改变两层 W 含量，检验硒化物莫尔畴的极化对比",
        "material": "近零扭角 [WₓMo₁₋ₓSe₂]/[WᵧMo₁₋ᵧSe₂]。两层均以 W 替代 Mo 金属位，名义 W⁴⁺/Mo⁴⁺ 和 Se²⁻，以实测晶格差匹配组合。",
        "evidenceLevel": "实读本期 Zhang 等 Nature Communications 早期出版社正文及 SI。图2e见硫化物合金层的成分定量，图3e/f结构失配和层别验证，图4、补图25关联畴与偏压。硒化物双合金层是待测构型。",
        "question": "两组双层具有匹配的实际失配和角度时，提高两层平均 W 比例，能否保持畴周期但改变畴间电势差与偏压响应？",
        "prediction": "若周期由实测几何决定、两种堆垛的层间杂化又对共同成分敏感，匹配失配、角度与应变后预计主周期重合，局部极化电势差或有可复测改变量。先验暂不指定电势差的符号。无趋势或只随应变、载流子密度变化，都限制该假设。",
        "basis": "Mo/W 同族，通常保留金属位价电子计数，Se 取代母文 S 的配位尺寸、金属—硫族键共价性和层间距离会共同变化，采用同配位的键长和实测晶格比较。W 的 5d 与 Mo 的 4d 杂化和自旋轨道背景不同，可能改变同类局域堆垛的电荷转移。两层同类非磁性价态，磁稀释和交换不作为主变量。实际阴离子缺位可能带来电荷补偿。双合金 layer 可能有成分团簇、局部 1T 类相、残余应变和价态漂移，不能预设均匀或稳定。",
        "difference": "已有单侧 Mo₁₋ₓWₓSe₂/MoSe₂ 异质结及纯端元 3R 滑移铁电。目标是双合金层对照，使两层平均成分和真实失配近似独立，在同几何下量铁电畴对比。",
        "plan": [
          "先筛若干近零扭角转移搭接。名义 (x,y)=(0.10,0.25) 和 (0.30,0.45) 只作初始制样矩阵，用实测晶格差重新配对。",
          "在转移前核单层金属位 W 比、AFM 厚度和 Raman/PL，转移后用 SHG 定方位并在重叠区用定标电子衍射和局部 TEM 验证角度、应变、相和畴周期。用 STEM-EDS 或等效定量找两层 W 分数和偏析。",
          "先做零偏 KPFM 与写入后延时，匹配背栅屏蔽及载流子条件。再做偏压相反的 PFM 读回和小面积脉冲电荷；以同区静电背景和泄漏校正作为物性判据。"
        ],
        "controls": [
          "同批等成分 (x=y) 对照，纯 MoSe₂ 与 WSe₂ 同质端元，已有单侧合金型对照，及相同角度/实测失配的双合金配对。固定衬底和封装、标定分区残余应变。"
        ],
        "falsifiers": [
          "若几何匹配后两组周期有超误差差异，先检验重构、应变或角度，简单几何假说需修订。",
          "若确认结构一致且电荷校验通过，双配对的畴电势与写入响应均不随平均 W 变化，则在该组成和条件下未见组成调制。只有写入瞬间电势差且快速消失时先检验陷阱。"
        ],
        "feasibility": "先用有经验的单层合金生长或已验成分的单层来源，加干法转移、SHG、AFM/KPFM。匹配接近零角且失配很小时需要局域衍射共享设备。",
        "risks": "两层的实际组成、取向与应变难以同时匹配。若出现共存多相、到处有污染泡、成分梯度大于设计差、端元对照无可逆电荷证据，暂停极化归因。",
        "nextStep": "先做等成分、单侧合金和两套双合金对照。在获取主周期之前，先验两层的配准和实测 W 比。",
        "queries": [
          "2026-12-16｜untwisted moire ferroelectric WxMo1-xSe2 MoSe2 alloy sliding ferroelectric",
          "2026-12-16｜two alloy layers Mo1-xWxSe2 Mo1-yWySe2 moire ferroelectric aligned composition",
          "2026-12-16｜site:patents.google.com tungsten molybdenum diselenide bilayer sliding ferroelectric",
          "2026-12-16｜tungsten molybdenum diselenide alloy bilayer lattice mismatch dissertation arXiv"
        ],
        "remainingChecks": [
          "待查不同记号的近邻样品、近零角的双合金器件、完整专利族和引文。对组合的相纯度和极化仍无实验证据。"
        ],
        "priorArt": [
          {
            "title": "Persistent photoconductivity in two-dimensional Mo1−xWxSe2–MoSe2 van der Waals heterojunctions",
            "url": "https://www.cambridge.org/core/journals/journal-of-materials-research/article/persistent-photoconductivity-in-twodimensional-mo1x-w-x-se2mose2-van-der-waals-heterojunctions/F5A5A72BEB0798DAFC4A41DDADE02676",
            "overlap": "已有单侧合金硒化物的二维垂直结与结构、光电证据。",
            "access": "公开题录与正文片段"
          },
          {
            "title": "Piezoelectric networks and ferroelectric domains in twistronic superlattices in WS₂/MoS₂ and WSe₂/MoSe₂ bilayers",
            "url": "https://doi.org/10.1088/2053-1583/abdd92",
            "overlap": "纯端元近对齐的晶格松弛与极化理论对照。",
            "access": "公开正文片段"
          },
          {
            "title": "Cumulative polarization coexisting with conductivity at interfacial ferroelectrics",
            "url": "https://patents.google.com/patent/WO2023248225A1/en",
            "overlap": "平行 TMD 堆垛及滑移极化已有公开专利。",
            "access": "公开说明书及权利要求"
          },
          {
            "title": "Optical investigation of many-body interactions in transition metal dichalcogenide heterostructures",
            "url": "https://www.ros.hw.ac.uk/items/052dd515-cba8-4b43-b8c6-c7079720c4ab/full",
            "overlap": "MoSe₂/WSe₂ 莫尔非均匀性及角度标定的学位先例。",
            "access": "公开仓储摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "单侧 WₓMo₁₋ₓSe₂/MoSe₂ 作为新的材料组合",
        "url": "https://www.cambridge.org/core/journals/journal-of-materials-research/article/persistent-photoconductivity-in-twodimensional-mo1x-w-x-se2mose2-van-der-waals-heterojunctions/F5A5A72BEB0798DAFC4A41DDADE02676",
        "reason": "已有该异质结生长及光电表征，作为邻近对照保留。"
      }
    ]
  },
  {
    "date": "2026-12-15",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-15",
    "scope": "限定检索 WS₂ 同质多层的非等角堆叠，重点核对周期交替同向扭角、相同平均扭角对照及厚区 E/I 激子测量。覆盖公开论文、预印本、专利和学位仓储。",
    "limitations": [
      "浏览了下列公开证据。专利族、近邻文献的完整引证链、各层扭角绝对值和同号交替序列的翻译异名仍待查。当前可制造性与新颖性待确认。"
    ],
    "ideas": [
      {
        "id": "ws2-two-step-twist-repeat",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "交替两种同向扭角的 WS₂ 多层能否改变厚区激子谱线",
        "material": "WS₂ 同质层序。相邻层同向旋转，令角增量交替为 6°−δ 与 6°+δ，使每跨两界面累计转角为 12°。δ=0 为控制，δ=2° 是第一组名义筛选角。",
        "evidenceLevel": "Dong 等期刊于 12 月 15 日上线，实读公开作者稿 arXiv:2506.21978v1 图1–4、Methods 和补图S3–S6。图2的约 6° 厚区出现 E/I 组且温变相反，补图S5有邻近未扭转对照，图4的单粒子模型关联面内与螺旋方向带边。",
        "question": "在平均扭角、总层数和整体手性相同的 WS₂ 多层中，角增量交替是否让 E 发光相对 A 变弱、分裂或展宽，并改变 I 组对层间振动的响应？",
        "prediction": "同向 4°/8° 周期相对于同向 6°/6° 单步堆叠，局部界面配准与剪切环境分成两类。若 E 依赖贯穿多层的同配准耦合，先检验归一到 A 的 E 光谱权重是否降低，再看差分反射的能量或线宽是否随 δ 系统变化。若仅有两组局域独立发光，交替结构光谱应由匹配厚度的 4° 和 8° 参考样混合近似解释。",
        "basis": "结构设计保留 W、S 位点、名义 W⁴⁺/S²⁻ 和电子计数，不引入异价补偿或磁性稀释。无须用离子半径推断相稳定。对比 Mo 或 Se 替换，这一轮保持 5d 自旋轨道背景和化学组成，集中改层间配准。界面调制仍可能经剪切/呼吸、层间距、局部键角或重构影响能带。W:S 缺陷、极化、滞留污染及应变需要实测。失去单层旋转重复后可在理想模型用二层螺旋基元。有限样品存在台阶、滑移与层错，可能失去这种对称。",
        "difference": "母文比较逐层恒角和普通螺旋。这个试验保持相同每两层累计转角，单独比较有序角序列，加入与之界面角直方图相同、排列次序打乱的对照来识别序列影响。",
        "plan": [
          "先在母文公开紧束缚框架上以两个不同的层间 hopping 矩阵代替单一接口，使用二层重复，和恒定 6° 模型比较带边 LDOS 重叠及模拟区间。输出趋势，保留对参数、层数和边界的敏感性。",
          "以干转移从同批 WS₂ 单层制作少层检验片，逐层用边缘形貌和偏振 SHG 记录取向。完成后用 AFM 探测厚度、气泡和残胶，Raman 查看应变和低频层间模。共享设备可补微区择区衍射和截面 STEM 检查真实层序，做 EDS/EELS 查偏析和异常缺陷信号。",
          "在相同衬底、收光、厚度和激发功率下测温变 PL 与差分反射，报告 E/A、I/A 与峰宽。若少层恒角控制尚无 E 或 I，先做厚度梯度和可辨性的试验。"
        ],
        "controls": [
          "同炉螺旋母体以及用同一转移工艺制得的 6°/6°、4°/4°、8°/8°；在层数允许时加 4°与8°界面数相同但顺序打乱的结构。相同基底、包封、层数及探测温度。"
        ],
        "falsifiers": [
          "可确认结构和厚度、重复达到误差阈值后，若交替与等角 E/A、共振和 I 组重复一致，当前角振幅下的序列调制假说未获支持。",
          "若交替结果能由 4°与8°参考谱叠加解释，局部界面解释领先。若差异只随 Raman 应变或 PL 饱和变化，暂缓将差异归因于螺旋周期。"
        ],
        "feasibility": "有二维材料干法转移、低温显微 PL、Raman 与偏振 SHG 即可做少层筛选。多至母体厚度的确定性层序难度高，未验证厚层 CVD 交替控制。",
        "risks": "角度偏差、扭角松弛、hBN/基底屏蔽和样品污染可能掩盖增量效应。稳定性和可制造性未确认。若角误差累计接近两类界面的差异、存在明显夹层或恒角控制无可测峰，停止主假设验证，先限于几何和厚度校准。",
        "nextStep": "先用同样机械转移做 6°/6° 与 4°/8° 的同层数最小配对，各记录逐层取向及一种低频 Raman，满足几何和质量条件后再进低温光谱。",
        "queries": [
          "2026-12-15｜WS2 alternating twist three dimensional spiral excitons repeated twist alternating angle 4 8",
          "2026-12-15｜WS2 twist-angle modulation AB 3D moire period-two WS2 multilayer excitons arXiv",
          "2026-12-15｜WS2 spiral nonuniform angle exciton thesis dissertation",
          "2026-12-15｜site:patents.google.com supertwisted spiral WS2 screw dislocation dichalcogenide tunable twist growth"
        ],
        "remainingChecks": [
          "补查 CN118441261A 的同族、完整权利要求与说明书中的层序范围，核对不同角度双莫尔异质结、局部晶格重构和光学报告的引证链。比较正式 WS₂ 论文及补件与 v1 的版本变化。"
        ],
        "priorArt": [
          {
            "title": "Deep Moiré Potential and Absence of Layer Polarization in Twisted Trilayer WS2",
            "url": "https://doi.org/10.1021/acs.nanolett.5c00259",
            "overlap": "已经制备 3.35° 和 0.35° 两种界面角的 WS₂ 三层，测了 STM/STS。两种角本身有先例，当前筛查目标为跨多层周期序列和同平均角光学对照。",
            "access": "公开摘要和补件目录"
          },
          {
            "title": "一种具有逐层扭曲角度的螺旋WS₂层状二维纳米材料及其制备方法",
            "url": "https://patents.google.com/patent/CN118441261A/zh",
            "overlap": "在螺旋 WS₂ 逐层取向生长方面有直接先例。当前构想针对同向二层角度基元、匹配平均角的对照及 E/I 谱线。专利覆盖待进一步核查。",
            "access": "公开专利题名、摘要和在线权利要求入口"
          },
          {
            "title": "Moiré physics in the semiconductor MoSe₂/WS₂ heterostructure",
            "url": "https://edoc.ub.uni-muenchen.de/33709/",
            "overlap": "角控异质双层与激发态理论的学位工作，提供层间耦合近邻线索。",
            "access": "公开学位题录与摘要"
          },
          {
            "title": "Localization-enhanced moiré exciton in twisted transition metal dichalcogenide heterotrilayer superlattices",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10182042/",
            "overlap": "有异质三层与莫尔发光的结构和光谱对照，提醒排除仅由单界面产生的相似 PL 行为。",
            "access": "开放全文"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把任意不等扭角 WS₂ 三层作为新结构",
        "url": "https://doi.org/10.1021/acs.nanolett.5c00259",
        "reason": "已有两种不等角的 WS₂ 三层及 STM/STS 实测。保留多次交替、同平均角和光学检验的窄假设。"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-14",
    "scope": "限定查询完整红宝石 CrTe₅ 网络的 Cs/Rb 低量同族替换、层间距与磁性的实验先例。包括 Cr–Te 竞争相、公开论文、arXiv、专利与学位目录。",
    "limitations": [
      "本次结果覆盖公开搜索及下列论文和专利片段。数据库晶体结构别名、早期俄文相图和专利族待补。"
    ],
    "ideas": [
      {
        "id": "cs-rb-chromium-telluride-ruby",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "少量 Rb 替换 Cs 后，完整红宝石层能否保留并缩短层间距",
        "material": "(Cs₁₋ᵧRbᵧ)₂₊ₓCr₆₋₄ₓTe₇₋₂ₓ。先做名义 y=0、0.025、0.05、0.10，x 以母相初始计量设计和实测收敛。拟置换层间 Cs⁺，Rb 的实际位置与缺陷耦合未知。",
        "evidenceLevel": "Röseler 等 arXiv:2612.18180v1 的合成与图2–5。Cs 相为 P6₃/mmc 且有 Cr/Te 缺位，两个 A₄ 端成员 C2/m；Rb₂ 配比试验未取得可用于结构测定的晶体。",
        "question": "在低替换量、相同 Cr/Te 实际计量下，能否保留完全由 CrTe₅ 四方锥构成的层网络，使 c 轴比 a 轴更显著缩短？",
        "prediction": "若 Rb 多在层间 Cs 位且 x 和堆垛统计变化小，预计随着真实 Rb 含量增加，层间距收缩优先出现在 c 轴，层内 Cr 连通仍与母相相同。若 c 轴不变或随 x 或相分数而变化，单一层间化学压力解释不足。磁性用母体 114 K 附近的异常作跟踪，不预设转变温度和传播矢量的方向。",
        "basis": "Cs 和 Rb 同族且假定均为 +1，比较相同配位下 Rb⁺半径较小。K⁺替换会给更大的尺寸差并提高其他层状竞争相可能性。价电子计数在理想 A 位等价替换下近似维持，真实样品的 Cr–Te 共价性、层内占位和空位分数受化学势影响。若 x 或 Cr 价态变化，等价替换近似失效。Cr 3d 替换未引入磁稀释，Te 自旋轨道环境总体保留，Cr–Te–Cr 键角及层间耦合仍可能改变。A₄ 与 pseudo-hollandite 的存在及端点合成失败提示低溶解度、相分离和不同配位的竞争。",
        "difference": "同论文已有纯 Rb₂ 尝试与 Rb₄ 相表征。这里测试富 Cs 端的有限替换量，比较控制了实际 Cr/Te 空位后的结构响应。",
        "plan": [
          "从同一批已通过精修的 Cs 母相开始，在具备惰性转运与合格封管的实验室做母体和 Rb 低量的配对试烧。保持前驱体总碱量、Cr/Te 和热程一致。",
          "用粉末 XRD 区分六方相、A₄ 单斜和 hollandite 竞争相，单晶 100 K 精修轴长、堆垛、位点。以多粒 WDS/EDS 检验实际 Cs/Rb/Cr/Te 比和分相；可用 XAS 辅助检查 Cr 的平均价态变化。",
          "同一批成分通过后再测场冷/零场冷磁化和比热，分别记录片面内外取向与实际组成。若可用中子装置，以母相及稀量样对照核传播矢量。"
        ],
        "controls": [
          "y=0 同炉母相、相邻炉位重复组、已知 Cs₄Cr₇Te₁₀ 与 Rb₄Cr₇Te₁₀ 竞争相，以及同炉 Rb 空白和实际 Cr/Te 计量相匹配的样品。"
        ],
        "falsifiers": [
          "若均一单相中 Rb 实量增加而 c/a 不呈预期变化，保持层间尺寸驱动假说为未获支持，核层内占位和相同缺陷含量。",
          "出现 Rb 富相、Rb 被拒入、堆垛严重变化或 Cr/Te 组成偏离母相时先停物性比较，回到成分与相平衡判定。"
        ],
        "feasibility": "现有手套箱、合格封管炉、惰性装样和粉末/单晶衍射可筛首轮，位点及价态需要共享高分辨衍射与谱学。质量门槛由母相复现和同区成分给出。",
        "risks": "活性碱金属和空气敏感相需要合格实验条件。Rb 的主相互溶、实占位、材料稳定性及新颖性均待确认。",
        "nextStep": "先重做两炉母体及 y=0.05 对照，以实测相组成和 c/a 的不确定度决定是否扩展梯度。",
        "queries": [
          "2026-12-14｜Cs2Cr6Te7 Rb2Cr6Te7 mixed alkali ruby lattice telluride",
          "2026-12-14｜Cs2Cr6Te7 Rb4Cr7Te10 chromium telluride solid solution arXiv",
          "2026-12-14｜Cs Rb chromium telluride hollandite thesis dissertation phase diagram",
          "2026-12-14｜Cs Rb chromium telluride site:patents.google.com"
        ],
        "remainingChecks": [
          "已查近邻相、母体正文及宽泛碱金属碲化物专利，待查结构数据库异名、引证链和专利族。母文独立 SI 的完整循环炉程仍待取得。"
        ],
        "priorArt": [
          {
            "title": "A ruby-lattice chromium telluride: Cr²⁺ square pyramids and modulated magnetic order",
            "url": "https://arxiv.org/abs/2612.18180",
            "overlap": "母文给纯 Cs 完整网络及 Rb₂ 合成尝试、两个 A₄ 磁结构。",
            "access": "公开正文"
          },
          {
            "title": "Ladder-Like Structural Architecture of Layered Magnetic A₂.₄Cr₈Te₁₄ (A = Rb, Cs) Compounds by Self-Flux Synthesis",
            "url": "https://archive-ouverte.unige.ch/unige:196564",
            "overlap": "Rb/Cs 已知梯状结构竞争相及碱金属碲助熔剂相选择。",
            "access": "日内瓦大学开放正式稿"
          },
          {
            "title": "Synthesis and Crystal Structure of the Pseudo-Hollandite Rb0.62Cr5Te8 and Analysis of the Electronic Band Structures of the RbxCr5Te8 Phases",
            "url": "https://www.academia.edu/82019980/Synthesis_and_Crystal_Structure_of_the_Pseudo_Hollandite_Rb0_62Cr5Te8and_Analysis_of_the_Electronic_Band_Structures_of_the_RbxCr5Te8Phases",
            "overlap": "Rb 铬碲化物近邻的非同构竞争相。",
            "access": "公开题录与稿件片段"
          },
          {
            "title": "Bi-alkali telluride photocathode",
            "url": "https://patents.google.com/patent/US4196257",
            "overlap": "涉及两种碱金属碲化物及光阴极，应用与主要晶相不同。",
            "access": "公开专利片段"
          },
          {
            "title": "Thermochemistry of metal-rich chromium telluride and its role in fuel-clad chemical interactions",
            "url": "https://www.academia.edu/21082248/Thermochemistry_of_metal_rich_chromium_telluride_and_its_role_in_fuel_clad_chemical_interactions",
            "overlap": "背景有二元 Cr–Te 相区及学位文献线索，未给所提三/四元主相。",
            "access": "公开摘要与参考文献片段"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "直接重做纯 Rb₂Cr₆Te₇ 作为新设计",
        "url": "https://arxiv.org/abs/2612.18180",
        "reason": "母文已尝试纯 Rb₂ 配方但未获合格单晶，改为富 Cs 端低替换量及位点对照。"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-13",
    "scope": "限定查询 Nd₀.₃Gd₀.₇CrO₃ 中低量 B 位 Ga 置换及 Cr 反铁磁转变的实验先例。检查稀土正铬酸盐的邻近组成、论文、预印本、学位库与公开专利。",
    "limitations": [
      "已查公开检索和下列原文/摘要，组成数据库与专利同族、引证链及部分论文全文待补。"
    ],
    "ideas": [
      {
        "id": "ndgd-chromite-ga-dilution",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在混合稀土正铬酸盐中独立检验 Cr 磁网络稀释",
        "material": "(Nd₀.₃Gd₀.₇)(Cr₁₋ₓGaₓ)O₃，名义 x=0、0.025、0.05、0.10 为筛选点。拟议 Ga³⁺替代六配位 Cr³⁺，实占位、氧含量与固溶上限未知。",
        "evidenceLevel": "12 月 12 日 Ihalage 等开放正文图3、Methods、SI 表 S1、S3 给母体正交 Pbnm 拟合与固相试验窗口。母相磁序未在该文测定。Sm、Dy 近邻体系有 Ga 稀释改变磁响应的报道。",
        "question": "固定 Nd:Gd=3:7 及合成、氧化条件，低浓度 Ga 能否保留 Pbnm 主相，并逐步削弱 Cr 子晶格的反铁磁有序温度？",
        "prediction": "Ga³⁺近等尺寸且无局域 3d 磁矩，若均匀取代且平均键角改变小，Cr–O–Cr 连通数下降，应出现母体 Cr 有序温度随实际 Ga 量下降或异常展宽。若同相同氧样品的 Cr 转变升高或稳定，单靠稀释不足，须考虑键角、各向异性、团簇或稀土耦合。低温重取向是否变化列为次级观测，先建立母体基线。",
        "basis": "Cr³⁺名义 3d³，Ga³⁺为闭壳层。相同六配位与 +3 价下半径相近，可把 Ga 作为优先的磁稀释试探；Al³⁺更小、会放大化学压力，Fe³⁺有磁矩、会引入交换路径。Ga/Cr 键共价性与电负性不同，Cr–O–Cr 键角、Cr–O 键长和氧缺陷仍需实测；等价替换不要求形式电荷补偿，实际缺氧或混合价可能出现。维持 A 位 Nd/Gd 名义比，稀土 4f 与 Cr 3d 的交换和晶场可继续影响各向异性；未加入 4d/5d 元素。正交三维网络的轴向各异，多个方向可能受不同程度的应变和稀释。Ga 进入稀土位、稀土镓氧化物、Ga₂O₃ 或未反应 Cr₂O₃ 及颗粒偏析均可能削弱解释。",
        "difference": "已有 Gd 位 Ga 取代、Sm/Y 或 Dy 铬酸盐的 B 位 Ga 磁稀释。不将磁稀释本身当作新概念。本候选固定 Nd/Gd 混合 A 位，并要求比较同批端元对照及 Cr 转变与稀土低温响应是否能分开。",
        "plan": [
          "先复做 x=0 和 x=0.05 两个同炉小样，使用母文固相预烧、压片和烧结窗口。原料和氧历程同批，做独立炉次后再扩梯度。",
          "以全谱精修和多粒 WDS/EDS 对照 Nd、Gd、Cr、Ga 实量和第二相。低量元素占位用合适的吸收谱或高质量衍射辅助。结合称重或适当氧/价态测量检查电荷补偿。",
          "同场同速测零场冷却和场冷磁化、交流磁化。以比热查体相 Cr 转变，重点记录低温稀土背景并在必要时做衍射。"
        ],
        "controls": [
          "同炉 x=0 母相、NdCrO₃ 和 GdCrO₃ 端元、实际成分梯度和两个独立炉次。若条件允许，加 x=0.05 的 Al 等价替换，衡量不同化学压力影响。"
        ],
        "falsifiers": [
          "若成分与键角分散足够小且 Cr 转变明显上移，拒绝单调磁稀释解释。",
          "若有 Ga 富第二相、实际 Ga 不入主相、母相磁转变无法复现或不同批氧差大，暂停扩大 x 并先核相。"
        ],
        "feasibility": "常规陶瓷炉、粉末衍射和 PPMS/SQUID 可完成首轮。Ga 的实际占位可能需要共享同步辐射或谱学。先做两个组成检查批间可重复性。",
        "risks": "Ga 固溶能力、氧偏离、晶界偏析、位点交叉和 Nd/Gd 背景掩蔽磁转变。候选的可合成性、新颖性和稳定性待确认。",
        "nextStep": "在同炉复做母体和 x=0.05，先通过相纯度与实量判定，再测磁化和比热。",
        "queries": [
          "2026-12-13｜(Nd0.3Gd0.7)(Cr1−xGax)O3 OR Nd0.3Gd0.7CrO3 gallium",
          "2026-12-13｜NdCr1-xGaxO3 OR GdCr1-xGaxO3 magnetic spin reorientation",
          "2026-12-13｜Nd Gd chromite Ga B-site magnetic dilution arXiv",
          "2026-12-13｜NdCrO3 Ga chromite dissertation OR thesis",
          "2026-12-13｜Nd Gd chromite gallium perovskite site:patents.google.com"
        ],
        "remainingChecks": [
          "已读 RSC 近邻全文相关段、Gd 铬酸盐摘要和机构学位库节选，检索 arXiv 与公开专利。继续查无机材料数据库的位点异名、两端磁相图、未全文读取的论文和专利族。"
        ],
        "priorArt": [
          {
            "title": "The tunable spin reorientation, temperature induced magnetization reversal, and spontaneous exchange bias effect of Sm0.7Y0.3Cr1−xGaxO3",
            "url": "https://pubs.rsc.org/en/content/articlehtml/2018/ra/c8ra05720f",
            "overlap": "稀土混占正铬酸盐中已做 Cr 位 Ga 稀释，近邻配方。",
            "access": "RSC 公开正文"
          },
          {
            "title": "Structural, magnetic and dielectric properties of Ga3+ substituted GdCrO3",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S030488532300999X",
            "overlap": "摘要给 Gd₁₋ₓGaₓCrO₃ 的稀土位取代与磁性，涉及近邻组成和替代位点。",
            "access": "出版社摘要"
          },
          {
            "title": "Investigation of magnetic and structural properties of rare earth substituted NdCrO3",
            "url": "https://gyan.iitg.ac.in/server/api/core/bitstreams/26a69fa7-3a59-47a4-a77a-9adf19294e99/content",
            "overlap": "NdCrO₃ 的稀土位替换与重取向作为母相背景。",
            "access": "机构学位库节选"
          },
          {
            "title": "Local inversion symmetry breaking and spin-phonon coupling in perovskite GdCrO3",
            "url": "https://arxiv.org/abs/1706.05547",
            "overlap": "GdCrO₃ 端元的自旋晶格耦合背景。",
            "access": "公开预印本题录与摘要"
          },
          {
            "title": "Coloured sintered part",
            "url": "https://patents.google.com/patent/WO2012085875A2/en",
            "overlap": "稀土/Cr 钙钛矿烧结的宽泛专利例，未在所读片段找到该双位配方的磁对照。",
            "access": "公开专利条款片段"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Sm/Y 铬酸盐 Ga 稀释与交换偏置作为新路线",
        "url": "https://doi.org/10.1039/C8RA05720F",
        "reason": "已有直接组成序列和磁性报道。保留 Nd/Gd 比例固定的选择及 Cr 转变判别。"
      }
    ]
  },
  {
    "date": "2026-12-12",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-12",
    "scope": "Fe–Mn–Cr 三元块体、α-Mn 型相与外延薄膜近邻。限定问题是固定 Fe/MgO(111) 时稀量 Cr 置换 Mn 是否保留 cI58，并改变同相膜的低温输运。",
    "limitations": [
      "公开检索覆盖预印本、论文、材料相图、公开专利和机构学位库。部分全文、国际专利同族、数据库相图区与外延取向记录待核。"
    ],
    "ideas": [
      {
        "id": "femn-cr-dilute-ci58-film",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "稀量 Cr 能否在 FeMn 外延膜中保留 cI58 相并改变低温输运",
        "material": "Fe₀.₅₀Mn₀.₅₀₋ₓCrₓ 薄膜，以 x=0、0.01、0.03 为名义筛选点。Cr 名义上从 Mn 通量中扣除，真实晶格位点及占位偏好未知。采用金属合金电子计数模型，局部形式价态未知。",
        "evidenceLevel": "Leng 等 arXiv:2612.16308v1，实际读正文及图1–5。约 20 nm FeMn 在 MgO(111) 与 LaSrAlO₄(001) 上有 cI58 的衍射与 STEM证据；未解析四类位点的元素占比及磁结构。早期块体相研究已有含 Cr 的 α-Mn 相关区域。",
        "question": "固定 MgO(111) 与膜厚，以低量 Cr 换掉等原子量的 Mn 后，cI58 特征峰、主体取向和薄膜微结构是否仍可保存？同相条件下的低温散射是否随实测 Cr 含量增强？",
        "prediction": "低 x 时如果 Cr 固溶且未破坏长周期堆垛，cI58 超结构反射和取向关系仍应可辨；随机 3d 替位引入势散射，预计同相、同厚且相近缺陷密度时残余电阻上升。若相和质量仍稳定而电阻不变或下降，简单无序散射假说不足，需查已有缺陷的补偿或电子结构变化。若信号只在相分离后出现，停止将它归因于 cI58 固溶响应。",
        "basis": "Cr 与 Mn 同属 3d 过渡金属，邻族替换改变名义 d 计数，降低元素电子数，磁矩及交换可能变化。该候选没有意图加入 4d/5d 强 SOC。相对相近的常见金属尺寸只提供低浓度筛选理由，四类局域配位的实际键长、化学压力、杂化和位点优先级均待实测。Cr 与 Mn 电负性相近只能作化学启发，金属相的局域电荷转移不可由离子价态规则确定。MgO 取向约束面内配准，应变、厚松弛、位点有序与层间扩散均会改变超结构峰。含 Cr 块体文献说明 α-Mn、γ、α-Fe 等相可能竞争，也存在偏析、贫 Mn 和互溶上限。选择 Cr 是为小幅改 3d 占据并使用可得竞争相对照，Fe 替掉 Mn 会耦合母体 Fe/Mn 偏离，4d/5d 替代会再引入较大轨道径向和 SOC 变化。",
        "difference": "早期块体已有 Fe–Mn–Cr 及 α-Mn 相区，另有高熵多元薄膜。这里测试固定 Fe 比、固定外延取向和温区的低量 Cr 置换梯度，并以双晶向 cI58 判相约束输运解释。",
        "plan": [
          "以母体论文 MgO(111) 方案先复现 1 nm 高温种层和 19 nm 上层。在同片见证区和相同名义总速率下设零、低、中 Cr 三点，记录原料、Cr/Mn 通量和温度。",
          "先做高动态范围 XRD 倒空间图、方位扫描和截面 STEM；以薄膜敏感方法校 Cr 实量和横纵分布，并区分 cI58、γ、简单 bcc、硅酸盐和氧化物。需要时引入多能量异常衍射约束位点。",
          "相与厚度合格后再做同几何四端 ρ(T) 与磁场扫、同片元素纯度及基底空白。磁散射的解释需附背景扣除及独立磁性测量。"
        ],
        "controls": [
          "x=0 母膜、衬底/封帽工艺空白、两个独立炉次、无 Cr 的相近 Mn 欠量对照。测端参考 γ-FeMn 或 bcc Fe–Cr 样仅作杂相图谱标尺。"
        ],
        "falsifiers": [
          "若 cI58 指纹、空间均匀性或零掺杂重复率不合格，停扩浓度并先修正种层与有序外延。",
          "在同相且无明显相分离的多炉样上，如残余电阻无相关趋势，拒绝拟议的单调散射增强。"
        ],
        "feasibility": "兼容三源 MBE 或以少量 Cr 通量校准的共蒸发设备；少量 Cr 的计量及位点鉴别优先用共享 STEM/EELS 或同步辐射。先判相再扩展低温输运。",
        "risks": "Cr 偏析、MgO 膜界面氧化、Mn 挥发、结构相竞争及衬底杂磁矩。未测合成、稳定性、真实位点、有序矩或定量输运。",
        "nextStep": "先做母膜和 x=0.01 配对生长，校准 Cr 实量并测相同面内超结构反射。",
        "queries": [
          "2026-12-12｜Fe Mn Cr alpha manganese cI58 epitaxy Fe0.5Mn0.49Cr0.01",
          "2026-12-12｜Fe–Mn–Cr alpha-Mn phase substitution manganese chromium thin film magnetism",
          "2026-12-12｜FeMnCr alpha manganese dissertation phase diagram",
          "2026-12-12｜Fe Mn Cr alpha manganese thin film epitaxy site:patents.google.com",
          "2026-12-12｜arXiv alpha Mn cI58 chromium FeMn epitaxial alloy"
        ],
        "remainingChecks": [
          "已读公开论文摘要、机构相图和学位库片段、专利公开实例。待查全组成图、沉积薄膜资料和区域专利同族。保持需查新。"
        ],
        "priorArt": [
          {
            "title": "Phase transformations in iron-chromium-manganese alloys",
            "url": "https://doi.org/10.1520/STP17922S",
            "overlap": "实测含 Cr 的块体 α-Mn、γ 等相与温变行为。",
            "access": "ASTM 公开摘要"
          },
          {
            "title": "Grain Boundary Oxidation in Iron-Based Alloys, investigated by enriched Water Vapour",
            "url": "https://wrap.warwick.ac.uk/id/eprint/67315/",
            "overlap": "关联 Fe–Mn–Cr 热平衡相图与氧化相。",
            "access": "机构公开稿相关相图"
          },
          {
            "title": "Combinatorial evaluation of phase formation and magnetic properties of FeMnCoCrAl high entropy alloy thin film library",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6536722/",
            "overlap": "五元薄膜组成图与磁性，已有薄膜多元合金案例。",
            "access": "公开全文段落"
          },
          {
            "title": "Permanent magnetic Fe-Mn-Cr alloy containing nitrogen",
            "url": "https://patents.google.com/patent/US3836406A/en",
            "overlap": "含 N 的 Fe–Mn–Cr 热轧与加工诱导相转变。",
            "access": "公开专利实施例"
          },
          {
            "title": "核磁気共鳴による反強磁性アルファマンガン金属の研究",
            "url": "https://ir.library.osaka-u.ac.jp/repo/ouka/all/2602/02446_Dissertation.pdf",
            "overlap": "α-Mn 四类位点及磁性的早期资料。",
            "access": "机构学位论文导言"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "仅验证块体 Fe–Mn–Cr 有 α-Mn 型相",
        "url": "https://doi.org/10.1520/STP17922S",
        "reason": "已有块体相与热变换证据。候选保留固定取向和薄膜厚度、稀量 Cr 梯度及同相输运对照。"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-11",
    "scope": "在 Bi-2212 同一薄片上比较同缺陷密度的有序与位置打散点阵，查低场匹配、局域磁图、MHz/GHz 噪声与植入损伤的近邻工作。",
    "limitations": [
      "公开检索包含论文、预印本、机构学位库及公开专利；正式论文和国际专利族覆盖待补。缺陷案例只作可验证假设。"
    ],
    "ideas": [
      {
        "id": "bi2212-square-random-matched-vortex-noise",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "同密度有序与打散钉扎点阵能否在 Bi-2212 中分离涡旋噪声",
        "material": "Bi₂Sr₂CaCu₂O₈₊ₓ 单相薄片。同一母片构建等点密度、等每点剂量的方阵与位置打散阵列。保留 CuO₂ 层配位为设计目标；点内氧缺位、离子占位和价态未知。",
        "evidenceLevel": "本期 Cheng 等公开 v1 图2–5及 Methods II、VI–XIII，用 NV 区分静态涡旋位置、MHz 与 GHz 噪声。先前 2610.41827 已用 He 离子在 Bi-2212 制造约 100 nm 有序阵列并测到输运匹配。",
        "question": "在固定板厚、平均损伤、氧状态平均值及 NV 间距时，磁通密度与点阵一一匹配能否只压低可定位于钉扎点之间的 MHz 谱权重？",
        "prediction": "方阵局部涡旋占据与位置打散区域相比，会在第一匹配附近增强有序占据，并在相同传感带宽内减小与点阵位置相关的热跳跃贡献。匹配场由每元胞一个磁通量子 Bφ=Φ₀/a² 选量级；退到相同无量纲场偏离后差异应减弱。近 Tc 的远离涡旋的 GHz 峰在两区应比局部 MHz 变化更小。若越过匹配场也保持相同差异，或两频段连同局域 Tc 一起漂移，更支持损伤引起的背景/载流子变化。",
        "basis": "保持 Bi、Sr、Ca、Cu 的母体组成，避免同族取代带来的层间压力、键角和电子计数共变。Sr/Ca 配位、Cu–O 电荷转移、层间耦合与平面应变可能被位移损伤改变。点内氧、Cu 的局域价态、重排与缺陷扩展未知；并不假设新增 4d/5d 自旋轨道作用或磁稀释。等点密度与总剂量用于约束缺陷扰动；稳定性和点损伤横向尺度须先测，Bi-2201 或非晶区等竞争相可能改变局域超导。已知 100 nm 间距示范匹配在较高场；面向 NV 视野可用 Bφ 反推微米级候选间距，实测空间分辨后再定标。",
        "difference": "有序柱缺陷、Bi-2212 的磁通匹配与对单个涡旋的局域成像均有前例。这里比较同片、同点密度和总剂量的方阵与位置打散阵列，并要求占据重排与局部两频带噪声对应。",
        "plan": [
          "先从同一母片切配对片，表征厚度、基线 Tc、残余场和 c 轴取向。用小窗口做低损伤试样，扫几何预测的匹配场附近，留无曝光对照。",
          "用局域成像或见证片截面核对标记位置、缺陷尺寸和深度，测 Raman/XRD 或微区衍射判相，用 EDS 对阳离子计量；氧和价态另行核对，不凭 EDS 给绝对氧比。",
          "同一 NV 高度与冷却史下，比较静态占据、临近缺陷与远离缺陷的 MHz 及 GHz 谱、局域 Tc 与片电阻。"
        ],
        "controls": [
          "未照射、等剂量过程空白、有序与位置打散三窗口；多色温、场冷和零场冷历史分别比较，保留近转变及远离转变的温区。"
        ],
        "falsifiers": [
          "在相、膜厚、Tc、探针高度和剂量均匹配时，如果占据相关峰与局域 MHz 变化不随磁通匹配出现，则放弃此点阵机制。",
          "若低剂量下无法在同片保存相与 Tc，或探针分辨率无法分开缺陷间距，停止把噪声差异解释成点阵有序。"
        ],
        "feasibility": "先以既有低温磁输运和 NV 方法定窗口，微区图案能力及薄片转运需共享设备。能够表征局域 Tc 后再做阵列扩展。",
        "risks": "束损使局部非晶化，邻区氧扩散或点间损伤重叠，缺陷应变影响层间耦合，探针高度差伪造局域谱权重。未测拟议阵列的形成良率及性质。",
        "nextStep": "在同一见证片上做方阵和等剂量打散阵列，先核尺寸与相，再检查第一匹配附近的涡旋占据。",
        "queries": [
          "2026-12-11｜Bi-2212 vortex artificial pinning focused ion beam NV magnetometry noise ordered randomized",
          "2026-12-11｜Bi2212 vortex periodic random pinning matched density nitrogen vacancy relaxometry",
          "2026-12-11｜dissertation superconducting vortices Bi2212 helium ion beam pinning periodic vortex matching repository",
          "2026-12-11｜Bi2212 high temperature superconductor artificial pinning centers ion irradiation site:patents.google.com"
        ],
        "remainingChecks": [
          "已打开公开摘要、机构学位记录和专利权利要求。待扩查具体点阵无序的学位全文、专利族与跨频段成像补件。"
        ],
        "priorArt": [
          {
            "title": "Creating functional nanostructures for vortex manipulation in superconducting Bi₂Sr₂CaCu₂O₈₊ₓ thin films via focused He ion beam irradiation",
            "url": "https://arxiv.org/abs/2610.41827",
            "overlap": "已发布 He-FIB 有序柱缺陷和磁输运匹配。",
            "access": "公开预印本摘要及机构题录"
          },
          {
            "title": "Observation of individual vortices trapped along columnar defects in high-temperature superconductors",
            "url": "https://www.nature.com/articles/35088021",
            "overlap": "已有 Bi-2212 柱缺陷的单涡旋实空间成像。",
            "access": "出版社题录、摘要和图注"
          },
          {
            "title": "Quantitative imaging of Abrikosov vortices by scanning quantum magnetometry",
            "url": "https://arxiv.org/abs/2602.13060",
            "overlap": "Bi-2212 和 YBCO 的低温扫描 NV 磁图。",
            "access": "公开预印本摘要"
          },
          {
            "title": "Focused Ion Beam Engineering of Superconductors for Vortex Control and Device Modification",
            "url": "https://escholarship.org/uc/item/65x8f0sz",
            "overlap": "FIB 涡旋调控的学位论文，包含 YBCO 器件实验。",
            "access": "机构学位摘要"
          },
          {
            "title": "Process for increasing the pinning force of superconducting Bi-Sr-Ca-Cu-O ceramic moldings",
            "url": "https://patents.google.com/patent/US5716909A/en",
            "overlap": "覆盖 Bi-2212 陶瓷析出次生相的钉扎路线。",
            "access": "公开专利权利要求"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "单独制作 Bi-2212 方阵 He 离子缺陷并测输运匹配",
        "url": "https://arxiv.org/abs/2610.41827",
        "reason": "已有直接实验。保留同片等剂量有序、打散比较与空间分辨双频带噪声这一可检验差异。"
      }
    ]
  },
  {
    "date": "2026-12-10",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-10",
    "scope": "单层 hBN 夹在取向可追踪的 MoS₂ 与 WS₂ 之间，检索旋转间隔层的面外电势、域切换和与直接接触基线的区别。",
    "limitations": [
      "已检索 c-MoS₂/WS₂ 的直接异质双层、极性 hBN 双层、hBN 支持外延三类近邻。可定向组装同位窗口的稳定性、稿件与专利族查新待确认。"
    ],
    "ideas": [
      {
        "id": "mos2-hbn-ws2-orientation-odd-polarization",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "单层 hBN 翻转能否改变 MoS₂/WS₂ 夹层的电场驱动极化",
        "material": "MoS₂/1L hBN/WS₂，平行 1H 外层，间隔层相对晶轴 0° 或 180°。拟以 W 替换一侧整层的 Mo，Mo⁴⁺ 与 W⁴⁺ 仅作名义层价和 d² 计数，界面电荷转移待测。",
        "evidenceLevel": "本期 Yang 等 v1 图1–3、Methods 与 Extended Data。MoS₂ 两侧的母体中，hBN 定向改变堆垛相应电势符号，电偏压可驱动暗场 TEM 所见畴壁。",
        "question": "两外层不同元素使结构产生固定极性时，原母体中随 hBN 扭转取向改变的分量能否保持、并在电压循环时跟随层间畴转变？",
        "prediction": "在同一接地条件和匹配的外层位移下，取 0° 与 180° 窗口的邻畴电势差求半和、半差。杂化若使 hBN 取向主导的局部偶极保留，半差将非零且翻转符号。以原位畴壁测量相校，排除两个区域只有静态功函数基线差。非零半和可反映 TMD 不对称和界面电荷转移。",
        "basis": "Mo 与 W 同族、均可用 1H 硫属层，采用整层替换保留硫配位、不依靠异价补偿。W 的 5d 与 Mo 4d 可能改变自旋轨道耦合和轨道杂化，但不以原子序数预言偶极方向或切换功。相同硫配位的晶格接近，真实层距及局部键畸变仍需测量。WS₂ 的引入削弱上下交换对称；hBN 面内 B/N 位置与两界面叠合、硫空位或水残留、应变和掺杂会改变信号。两层 TMD 未假定具有局域磁矩。路线靠干转移保留各自稳定母相，不涉及体固溶，仍需处理部分失配、气泡、局部起皱和间隔层滑动。",
        "difference": "直接接触 MoS₂/WS₂ 的铁电、双层 hBN 作为有源层、以及在 hBN 衬底上生长 MoS₂/WS₂ 均有先例。这里测试的是两外层中间的单层 hBN 向上与向下相邻界面，及同片邻畴差中的取向奇分量。",
        "plan": [
          "剥离单层并记录 Raman／PL 层数、AFM 挠度与 SHG 晶轴，利用同片 hBN 切半旋转，对比共享同一 MoS₂、WS₂ 外层和石墨接地的两个窗口。",
          "做室温同区 KPFM 和相同栅步阶的回零测试，保留偏压扫速、循环序列与温度。只有符号与域界位置匹配才准备 Si₃N₄ 支撑膜做暗场或扫描衍射定位。",
          "用同取向、大垂直间隔和已有相对位移的简化模型计算两种 hBN 取向的宏观电势差，检查 Mo 与 W 的可能局部失配是否破坏用于对照的位移标签。"
        ],
        "controls": [
          "同衬底直接 MoS₂/WS₂、MoS₂/1L hBN/MoS₂、WS₂/1L hBN/WS₂ 和 2L hBN 厚度对照。正反堆叠、固定片区逐栅测、至少两个独立母片。"
        ],
        "falsifiers": [
          "如果外层取向、定位和噪声合格，两窗口只有功函数均值差，邻畴电势差与场驱动运动无取向关联，则此条件下的取向奇极化假说失效。",
          "出现多层 hBN、明显气泡、滑移导致同片结构标签丢失，或对比随扫速和接地漂移时，停止提取材料本征反转功。"
        ],
        "feasibility": "干转移、SHG 与 KPFM 可做首轮。完成相对取向与同区电势才使用可偏压 TEM。可先以小视野高质量样品验证，无需大面积 CVD。",
        "risks": "不匹配使无域或域密度变化，hBN 界面污染和错位，外层不同带边导致电子陷阱光电压，偶极太小。现有数据不能确认所设计结构的相稳定、制备良率和研究新颖性。",
        "nextStep": "在同一对外层片中制备 0°/180° 两个单层 hBN 窗口，同接地下先测可复现的取向奇电势差。",
        "queries": [
          "2026-12-10｜MoS2 WS2 hBN 180 orientation sliding ferroelectricity superlubric polarization MoS2 hBN WS2 heterotrilayer",
          "2026-12-10｜WS2 hBN MoS2 ferroelectric polarization rotated boron nitride site:arxiv.org OR site:edu",
          "2026-12-10｜MoS2 WS2 boron nitride rotational ferroelectric polarization site:patents.google.com",
          "2026-12-10｜MoS2 hBN WS2 rotational interlayer polarization thesis ferroelectric embedded monolayer hBN"
        ],
        "remainingChecks": [
          "记录已打开的公开摘要、预印本、项目或答辩记录和开放专利。专利族、纯公式检索、会议全文及未索引学位库待补。"
        ],
        "priorArt": [
          {
            "title": "Ferroelectricity in untwisted heterobilayers of transition metal dichalcogenides",
            "url": "https://pubmed.ncbi.nlm.nih.gov/35617404/",
            "overlap": "直接接触的共格 MoS₂/WS₂ 中已观察面外铁电与压电。",
            "access": "公开摘要及中科院半导体所收录 PDF"
          },
          {
            "title": "Sliding-Ferroelectric hBN Bilayer Controlled Carrier Lifetimes in TMD Heterostructures",
            "url": "https://doi.org/10.1002/smll.202600046",
            "overlap": "模拟 MoSe₂/双层 hBN 和 WSe₂/双层 hBN 的极化—复合耦合。",
            "access": "公开 PubMed 摘要"
          },
          {
            "title": "Direct Growth Of 2D Semiconductors on Hexagonal Boron Nitride",
            "url": "https://physics.sdsu.edu/direct-growth-of-2d-semiconductors-on-hexagonal-boron-nitride/",
            "overlap": "报告在 hBN 上生长 MoS₂/WS₂ 等堆栈的学位工作，hBN 此处是衬底。",
            "access": "机构公开学位摘要"
          },
          {
            "title": "Semiconductor device",
            "url": "https://patents.google.com/patent/US20140197459A1/en",
            "overlap": "近邻专利说明 TMD 沟道、单层 hBN 介电和替换成铁电的应用；当前只查公开条文。",
            "access": "公开专利"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "直接共格 MoS₂/WS₂ 双层的面外滑移极化",
        "reason": "已有直接制备、极化和隧穿对照。",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35617404/"
      }
    ]
  },
  {
    "date": "2026-12-09",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-09",
    "scope": "已知 Ta₁₋ₓNbₓTe₂ 系列在保留 3×3 低温相时的超快光谱与结构响应，按组成、性质、预印本、学位和专利查近邻。",
    "limitations": [
      "已知材料系列。具体动力学判据等待进一步查新和实验验证。"
    ],
    "ideas": [
      {
        "id": "tate2-nb-trimer-hot-electron-decoupling",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "低量 Nb 替位能否缩小 TaTe₂ 电子失相干与晶格响应的时间差",
        "material": "Ta₁₋ₓNbₓTe₂，Nb 进入 Ta 金属位，先选仍显 3×3 低温相的两个低 x。用 Te²⁻ 的形式计数对应金属位 4+、名义 d¹；真实价态、电荷转移与链内占位待测。",
        "evidenceLevel": "本期 Wu 等公开接收稿图1–4、Methods、SI Notes 1–5。母体早期谷填充强，峰间距收缩较迟、较小。已有 CVT 固溶系列的静态转变被 Nb 抑制。",
        "question": "保持低温 3×3 相，匹配初始有序程度和注入电子能量后，低量 Nb 是否让晶格超结构峰与能隙幅度更早衰减？",
        "prediction": "假说是低量 Nb 削弱或打散一部分 Ta–Ta 局部键合。在同一吸收通量、实测电子温升和近似相同的平衡超结构归一口径下，随实测 x 上升，超结构峰面积与峰间距的下降更接近谷填充时刻，并呈更大的相对变化。若只有基线展宽增大，面积与峰间距的相对动力学保持，倾向无序散射解释。",
        "basis": "同族 Nb 与 Ta 名义等价，保持 Te 配体、电子计数和框架，避免 W/Mo 等不同 d 计数把载流子变化混入。Nb 的 4d 更局域且自旋轨道作用通常弱于 Ta 5d，可能改局部杂化和键强。相同六配位四价半径近似，平均化学压力未必占主导；实际键角、层距、局部键长和金属位偏好要测，不能仅按原子序数排序。当前观察无须假定出现局域磁矩或磁稀释。两端元存在不同温区畸变，低量固溶还可能导致局域 3×1／3×3 混相、Te 缺陷和链位选择。",
        "difference": "单做 Ta→Nb 固溶和静态转变早已发表，TaTe₂ 的超快结构淬火也有前作。此处检验的是保留母相的低 Nb 序列中，在匹配光吸收、平衡序和电子温升后，峰距与结构峰的响应是否更早追上谱谷填充。",
        "plan": [
          "按已报道固溶晶体路线做母体及至少两个低 Nb 批。先用 WDS／EDS 面扫与定点复测实际 x、Te 偏离和梯度，用单晶 XRD／低温衍射判定结构、第二相与孪晶。",
          "用同一温度相对各自转变温度和同一实测 3×3 强度范围建立对照，校准厚度、热容近似和光吸收。低通量下测 tr-ARPES 谱谷、峰距以及独立时分辨衍射；先和母相对时对位。",
          "对每个 x 保存至少两个位置，按实测成分重画谷填充、峰宽、峰间距、超结构峰面积/宽度/中心及响应函数卷积，比较延迟不确定度。"
        ],
        "controls": [
          "母体 TaTe₂、低 Nb 两点、多点同批；NbTe₂ 端元仅作结构与光学参照。比较共同绝对温度和共同相对转变温度，检查热积累与非热效应。"
        ],
        "falsifiers": [
          "在匹配吸收和有序程度下，若 x 增大而峰距与超结构的时序、幅度在误差内不变，假说受限。只有谷更快填充支持散射变量。",
          "出现 3×1 与 3×3 混相、Te 偏离严重、成分不均或端元结构已替换母相时停止把趋势归给同相键合。"
        ],
        "feasibility": "已知静态 CVT 系列可作为样品基础，优先做成分、衍射、输运与光学吸收，只有同相和批次重现后预约超快 ARPES／衍射。",
        "risks": "混相、Nb 偏析、随 x 同时改变吸收和电子热容、不同探针体积及大于效应的零时不确定度。公开结果不能确认拟议低 Nb 批在所选温区的稳定性或创新性。",
        "nextStep": "先筛母体和两个实际低 Nb 点的 3×3 峰及 Te 计量，合格后在同吸收通量测峰面积、谱峰距和谷的时延。",
        "queries": [
          "2026-12-09｜Ta1-xNbxTe2 OR TaTe2 Nb substitution + 3x3 trARPES pump probe",
          "2026-12-09｜TaTe2 Nb trimer gap filling time-resolved site:arxiv.org",
          "2026-12-09｜TaTe2 Nb 3x3 ultrafast thesis；TaTe2 NbTe2 charge density wave site:patents.google.com"
        ],
        "remainingChecks": [
          "已核公开论文题录、预印本、学位摘要和开放专利，等价公式、未索引论文及专利族仍需补查。仅以待进一步查新的物理假设发布。"
        ],
        "priorArt": [
          {
            "title": "Structural, electrical, and thermoelectric properties of distorted 1T-Ta1-xNbxTe2 single crystals",
            "url": "https://doi.org/10.1209/0295-5075/109/17003",
            "overlap": "直接报道了对应固溶系列的制备、结构与静态性质变化。",
            "access": "公开题录和摘要"
          },
          {
            "title": "Femtosecond trimer quench in the unconventional charge-density-wave material 1T′-TaTe₂",
            "url": "https://doi.org/10.1103/PhysRevB.110.085155",
            "overlap": "母相超快衍射，给结构测量的对照。",
            "access": "机构公开稿"
          },
          {
            "title": "Light-induced phase transition and femtoseconds electronic dynamics in TaTe2",
            "url": "https://www.politesi.polimi.it/handle/10589/235536?mode=complete",
            "overlap": "邻近母相飞秒 tr-ARPES 学位工作。",
            "access": "机构学位题录和摘要"
          },
          {
            "title": "Electrically conductive thin films and electronic devices including the same",
            "url": "https://patents.google.com/patent/KR20150142372A/en",
            "overlap": "覆盖单斜 TaTe₂／NbTe₂ 类导电薄层的专利，未据此认定超快量对照。",
            "access": "公开专利正文"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 TaTe₂ 的 Nb 固溶与静态转变抑制作为新材料结论",
        "url": "https://doi.org/10.1209/0295-5075/109/17003",
        "reason": "已有直接的组分系列和静态物性证据，当前只提出同一低温相中的结构与电子动力学对照。"
      }
    ]
  },
  {
    "date": "2026-12-08",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-08",
    "scope": "比较悬空少层石墨烯的 hBN 覆层正反层序、凝结几何与湿度反射的已有论文、预印本、学位与专利。",
    "limitations": [
      "待进一步查新。通用 hBN 防湿方案已有公开工作。该正反层序的比较仅是假设。"
    ],
    "ideas": [
      {
        "id": "suspended-graphene-bn-face-controls",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "用正反面单层 hBN 区分悬空石墨烯的润湿和力学效应",
        "material": "悬空 hBN(1L)/石墨烯(5L) 与同总层数的反向石墨烯(5L)/hBN(1L) 对照。RH 从上表面单侧引入。层数与覆盖连续性待核。",
        "evidenceLevel": "12 月 8 日 Liu 等公开接收稿图1–5、Methods 与可读 SI，5/10 层膜的湿度反射非线性并伴随液滴分布变化。已发表的 hBN 润湿和封装石墨烯粗糙度为支持与限制。",
        "question": "固定膜厚、张力、腔长时，仅改变暴露面终止层，是否足以让液滴分布和非单调反射转折同步移动？",
        "prediction": "若主导变量是上表面凝结，换成 hBN 暴露面后液滴覆盖–RH 曲线会系统改变，反射转折随表面成像指标移动。把反射按实际径和覆盖率重排后两组差值应缩小。若两种层序的曲率相近而光学差异与液滴无关，应先检验光学边界或湿度驱动张力。",
        "basis": "文献事实是独立样品的 −OH/含氧环境与膜褶皱讨论、液滴和模型散射之间存在相关。物理类比来自 hBN 热力学较稳定、sp² 六方，并且 B–N 键电性区别于 C–C。结构上保持石墨烯层数与名义面内载流子体系，把单层 hBN 上下互换可约束一部分厚度和刚度变量。该设计无需引入 3d/4d/5d 磁矩或磁稀释。近邻层耦合、褶皱、干转移残留、表面电荷和空气老化仍可改变信号。恐有裂边、气泡、不完全封闭或界面水进入，不能假定只变一个化学参数。",
        "difference": "石墨烯上覆 hBN 防湿已有专利。当前假设限于两种次序、同层数、同间隙的悬空湿度实验，要求同测滴径、覆盖和干膜形变，分别拟合光学和机械变量。",
        "plan": [
          "同一批商业 5 层膜分四组，裸膜、1L hBN 上覆与下覆、空腔。每张在小孔窗口干转移后先做 AFM 台阶和 Raman 线扫核膜完整性。",
          "同腔长在干燥/稳定湿度对照区测条纹与膜共振，选张力和无孔面积可比的样品。记录 hBN 晶片来源、位向、多点覆盖与不确定度。",
          "用单侧受控湿度、合格露点计和同步同一区光学成像采集升湿/降湿。对照膜的光谱移动和表面液滴直径、覆盖率，重复多腔。"
        ],
        "controls": [
          "5 层母膜、两种同总厚度层序、空腔，增加支撑区及独立 hBN 润湿片。无湿度时空腔和两种层序分别标定干涉转移函数。"
        ],
        "falsifiers": [
          "仅有不连续 hBN 或两层序的有效张力、温漂差超同批基准时暂停物理归因。",
          "上表面切换未改变水滴径/密度，反射却明显变化，液滴主导假说不成立。若漂移全由腔长变化解释，停止将其作为湿润散射证据。"
        ],
        "feasibility": "先用显微干转移、AFM、Raman、湿度腔与现成光纤谱仪。ESEM 或受控转台只用于通过首轮完整性和重复性的样品。",
        "risks": "低层数 hBN 转移损伤、湿气沿边进入、微腔太小无法同步成像、膜张力分散和转移污染。可制备性、稳定性和本设计的新颖性仍待验证。",
        "nextStep": "先做同孔径上下覆层各三片，建立干膜形变和真实 RH 误差。如果层序不能独立于膜张力控制，先缩小比较到已知张力的成对薄膜。",
        "queries": [
          "2026-12-08｜suspended few-layer graphene hBN top bottom wetting condensation Fabry Perot reflectivity",
          "2026-12-08｜graphene hBN suspended encapsulated water condensation wetting arXiv roughness",
          "2026-12-08｜graphene hBN wettability optical humidity site:patents.google.com；Exploring the Wetting Property dissertation"
        ],
        "remainingChecks": [
          "看过母文、近邻润湿和封装论文、学位仓储与公开专利。继续查正反层序、单侧湿度、腔层厚度的材料数据库与专利族。当前不作穷尽结论。"
        ],
        "priorArt": [
          {
            "title": "Non-wetting of condensation-induced droplets on smooth monolayer suspended graphene",
            "url": "https://www.nature.com/articles/s43246-022-00294-8",
            "overlap": "悬空单层与多层湿润均已有实测，缺少这里设定的同总层厚正反结构对照。",
            "access": "公开正文 ESEM 与结果"
          },
          {
            "title": "Suppression of intrinsic roughness in encapsulated graphene",
            "url": "https://doi.org/10.1103/PhysRevB.96.014101",
            "overlap": "悬空封装会改形貌，固定机械变量有必要。",
            "access": "公开作者稿粗糙度比较"
          },
          {
            "title": "Exploring the Wetting Property of Selected 2D Materials",
            "url": "https://eprints-prod-01.library.pitt.edu/45445/",
            "overlap": "石墨烯、hBN 的润湿与支撑效应已有学位研究。",
            "access": "学位仓储摘要"
          },
          {
            "title": "Optical sensor and method for manufacturing same",
            "url": "https://patents.google.com/patent/US20220140163A1/en",
            "overlap": "用 hBN 覆层保护光学石墨烯免受水吸附已有专利。",
            "access": "公开专利结构说明"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "以加 hBN 作为全新的石墨烯防湿方案",
        "url": "https://patents.google.com/patent/US20220140163A1/en",
        "reason": "公开专利已明确 hBN 钝化以抑制石墨烯吸附空气水分。改为区分薄膜力学与液滴散射的层序对照。"
      }
    ]
  },
  {
    "date": "2026-12-07",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-07",
    "scope": "围绕镍锑氧化物的 Y/La 替换、相近砷化物和正交畸变检索论文、预印本、专利和学位索引。",
    "limitations": [
      "待查新的物理假设。Y占位、可合成性、稳定性和创新性尚待验证。"
    ],
    "ideas": [
      {
        "id": "la-y-ni5sb3-orthorhombic-strain",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "(La₁₋ᵧYᵧ)₂O₂Ni₅Sb₃ 中稀土氧层对正交畸变的影响",
        "material": "(La₁₋ᵧYᵧ)₂O₂Ni₅Sb₃，假设等价 Y³⁺ 优先进入萤石型稀土氧层的 La³⁺ 位。实测占位、空位补偿和可达组成尚未知。",
        "evidenceLevel": "arXiv:2612.06697v1 图1–4及实验。Sb 端室温 Immm，变温索引在室温至 825 K 的 a−b 从约 0.019 降至 0.008 Å。As 端和 As/Sb 中间组成的对称性提供参照。",
        "question": "在 Ni/Sb 比与氧计量接近母体时，缩小稀土氧层的有效尺寸，能否削弱 Ni–Sb 块层与间隔层之间维持的面内正交畸变？",
        "prediction": "本站假说是小量 Y 进入 La 位后，等温正交应变 |a−b|/(a+b) 下降，且 (200)/(020) 与 (215)/(125) 两对分裂一起收敛。即使峰差减小，也要核分辨率、可逆性和占位才可判断是否进入四方相。",
        "basis": "已知事实是镍锑块与稀土氧层交替、Sb 端结构随温度和 As/Sb 组成改变。物理类比是 La³⁺ 和 Y³⁺ 在同配位数下的尺寸差，Y 的配位偏好可改变氧层与块层面内匹配及局部键角；Y 不带开放 4f 局域矩，比引入 Pr/Nd 更便于隔离尺寸作用。它也不像直接把 Ni 的 3d 位替换为 Cu 或 4d/5d 元素那样直接改变 Ni–Ni 路径与电子计数。名义同价不保证氧不变，Y 局域电负性、键强、占位及 SOC 经配体杂化的间接改变仍可能伴随相分离和无序。",
        "difference": "母文扫描 As/Sb 与 Ni/Cu，相关前作扫描了含 As 的稀土系列。本设想固定 Sb 和 Ni，改氧间隔层，配对母体的物理应变与成分应变。",
        "plan": [
          "先按已公开母相热程做母体和两档低名义 Y 的重复多晶批，端元只作相组成探索。",
          "用内标 PXRD 对正交、四方和混相进行拟合，WDS 做多晶粒 Y/La/Ni/Sb 定量并检查 Y₂O₃、镍锑化物及稀土锑化物。必要时补衍射占位与 O 定量。",
          "对单相样做同温点升降温衍射，配套母体低压弹性数据，只在确认可逆均匀后测电阻和磁响应。"
        ],
        "controls": [
          "同炉热史母体、低量实测 Y 梯度及探索性名义 Y 端。维持 Ni/Sb 与烧结密度接近，控制 XRD 内标和热漂移。",
          "母体可另做外压对照，检查压缩和取代的效应是否能用同一面内或层间几何量表述。"
        ],
        "falsifiers": [
          "若 Y 主要进竞争相，或只能看到随 y 增宽的峰，停止用均匀固溶解释。",
          "若 c 或平均面内晶格收缩但两对分裂均增大，简单失配释放假说受限。若仅一对峰变宽，先核织构、孪晶和微应变。"
        ],
        "feasibility": "常规惰性装料、粉末衍射、微区成分与变温台可先完成低量筛选。实际占位和局域氧环境可视结果申请高分辨衍射或显微分析。",
        "risks": "Y₂O₃ 残留、稀土–Sb 竞争相、互溶度不足、薄弱的峰分裂和微应变混淆。稳定性、可合成性和新颖性均待验证。",
        "nextStep": "用未掺杂和两个低量加入点做独立同热史批，先核 Y 含量及两对结构峰的重现性。未达到单相与均匀条件，暂缓扩展高温和压力测试。",
        "queries": [
          "2026-12-07｜La2O2Ni5Sb3 OR La2Ni5Sb3O2 + Y2O2Ni5Sb3 OR yttrium chemical pressure",
          "2026-12-07｜Ni5Sb3 + oxyantimonide + yttrium lanthanum solid solution",
          "2026-12-07｜La2O2Ni5As3 OR La2Ni5As3O2 + rare earth + site:edu OR site:ac.cn dissertation",
          "2026-12-07｜La2O2Ni5Sb3 OR Y2O2Ni5Sb3 + site:patents.google.com"
        ],
        "remainingChecks": [
          "公开网页、arXiv 检索和机构仓储已核见 Ni–As 近邻与母相。限定专利、学位检索尚不足以覆盖结构数据库、公式索引变体及未数字化档案。"
        ],
        "priorArt": [
          {
            "title": "Discovery of novel Ni-Based Layered Structure and its Derivatives",
            "url": "https://arxiv.org/abs/2612.06697v1",
            "overlap": "锑端母体及结构畸变、As/Sb 和 Ni/Cu 数据。",
            "access": "公开正文"
          },
          {
            "title": "Structure and Transport Properties in Itinerant Antiferromagnet RE2(Ni1–xCux)5As3O2 (RE = Ce, Sm)",
            "url": "https://doi.org/10.1021/acs.inorgchem.8b03360",
            "overlap": "稀土层与磷族块层近邻，配体为 As，未检验本题的含 Sb、低 Y 系列。",
            "access": "机构公开稿首页与结构和讨论段"
          },
          {
            "title": "c-Axis dimer inducing dome-like superconductivity in weakly correlated RE2Cu5As3O2 (RE = La, Pr)",
            "url": "https://arxiv.org/abs/1808.06857",
            "overlap": "相关稀土氧间隔层与二聚键，主体是 Cu–As。",
            "access": "公开题录和引用交叉核对"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "重复做 Ni 位 Cu 替换或 As 位 Sb 替换作为新组成",
        "reason": "母文已经扫描这些组分，所以改用稀土氧层的 Y/La 占位提出独立变量。",
        "url": "https://arxiv.org/abs/2612.06697v1"
      }
    ]
  },
  {
    "date": "2026-12-06",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-07",
    "scope": "检索母体与(Sr₁₋ᵧBaᵧ)₂IrO₄的同义式、组分系列、目标物性、专利和学位稿。",
    "limitations": [
      "待查新的物理假设。新颖性、稳定性与可合成性待验证。"
    ],
    "ideas": [
      {
        "id": "ba-sr-iridate-helicity-magnon",
        "title": "低量 Ba 对 Sr₂IrO₄ 带隙下手性磁振子驱动的影响",
        "material": "(Sr₁₋ᵧBaᵧ)₂IrO₄。预设 Ba²⁺ 替 Sr²⁺，Ba 位、氧空位及固溶范围以实测确认。",
        "evidenceLevel": "母文图1–4、Methods、公开 SI，0.5 THz Kerr 振荡在 9 μm 隙下激发翻转圆偏振时反相。现有 Ba 替换结构与静态磁性文献为近邻约束。",
        "question": "在低 Ba 且保持同一磁相时，归一化的手性奇分量能否随八面体转角系统改变？",
        "prediction": "假设如果反对称光–磁耦合依赖八面体转角，且实际 Ba 降低转角，扣除吸收、体积和静态灵敏度差异后的螺旋度奇分量会减小。若转角减小而奇分量稳定或增大，应转向对称耦合或光学张量的解释。",
        "basis": "同配位的 Ba²⁺ 比 Sr²⁺ 大，提供 A 位几何调节，避免 Rh 等 4d 直接置换 Ir 5d 引起的磁矩稀释和强 SOC 变量。A 位等价仍可能改变 Ir–O 键角、层间耦合、畴比例和氧缺陷。已有研究显示少量 Ba 即能明显影响静态磁特征，优先验证是否保持母相。Ba₂IrO₄ 端元结构/入射行波与母相不同，只做对照。",
        "difference": "A 位 Ba 系列和端元磁谱已有工作。拟检验同一低 Ba 相内，以绝对光学标定比较 9 μm 螺旋度奇响应与局域结构角度的相关性。",
        "plan": [
          "并行做 x=0 母相与两档低名义 Ba 混合点，按母相公开自助熔剂热史起步并独立校验偏析与实际 Ba 含量。",
          "Laue 定向、单晶结构超晶格峰、WDS 多点和氧/磁响应筛查，确定相纯、转角可分辨且仍在同一磁相。",
          "用同片 9 μm σ+、σ− 和线偏振以及 1.3 μm 对照，保存相位与奇偶通道。归一需独立校准反射、泵浦光斑、静态 Kerr 和探测深度。"
        ],
        "controls": [
          "原母相、两档实际低 Ba、端元公开 RIXS 和衍射；Ba 端元不与母相比作单一变量连续曲线。使用同取向、样品温度和磁历史比较。"
        ],
        "falsifiers": [
          "发现第二相、氧缺陷主导、磁序改变或控制样无法复现母相手性，先停止跨组分比较。",
          "角度减小、吸收及磁相可比而手性奇分量不降，否定简单转角控制。偏振翻转信号可由仪器背景重现时拒绝磁解释。"
        ],
        "feasibility": "首轮现有高温晶体设备、衍射、磁性和成分分析。9 μm 泵浦及相位分辨 Kerr 需中红外平台协作。",
        "risks": "Ba 偏析、有限互溶、端元结构不同、磁相快变以及吸收深度随组分变。稳定性与新颖性待核。",
        "nextStep": "先以母相和两档低 Ba 做成分、角度、磁态三道筛查，通过后再分配中红外机时。",
        "queries": [
          "2026-12-07｜Sr2IrO4 Ba substitution structure magnetism photoexcitation helicity magnon",
          "2026-12-07｜Sr2-xBaxIrO4 OR Ba2IrO4 ultrafast Kerr two-magnon arXiv",
          "2026-12-07｜Sr2IrO4 Ba site:patents.google.com；Ba Sr iridium oxide site:tohoku.repo.nii.ac.jp"
        ],
        "remainingChecks": [
          "已找到 Ba 固溶结构与磁性、Ba₂IrO₄ 磁激发、光掺杂和学位相关工作。精确角度–手性测量的多语全文与专利族覆盖仍待补。"
        ],
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "priorArt": [
          {
            "title": "Ba₂IrO₄ 的磁激发",
            "url": "https://doi.org/10.1103/PhysRevB.107.054423",
            "overlap": "已知 Ba 端元磁谱与 Sr 母体不同；端元谱是比较线索。",
            "access": "作者公开正文"
          },
          {
            "title": "Sr₂IrO₄ 磁交换综述及结构工作入口",
            "url": "https://web.tohoku.ac.jp/mqp/research/sr2iro4/",
            "overlap": "已有 Ba 替换结构与静态磁性工作，低量仍须确认所处磁相。",
            "access": "机构条目与公开学位线索"
          },
          {
            "title": "光掺杂 Sr₂IrO₄ 的超快自旋动力学",
            "url": "https://doi.org/10.1103/PhysRevX.9.021020",
            "overlap": "以未取代母体为主的光掺杂 Kerr 近邻。",
            "access": "公开正文"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "Ba 替换 Sr₂IrO₄ 本身",
        "url": "https://tohoku.repo.nii.ac.jp/record/70659/files/20150325-ITO-2896-1.pdf",
        "reason": "已有 Ba 与相关位点替换表征。本期仅提出归一化隙下手性响应与转角的配对检验。"
      }
    ]
  },
  {
    "date": "2026-12-05",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-07",
    "scope": "检索母体与Co₃₊ₓ(Sn₂₋ₓ₋ᵧGeᵧ)S₂的同义式、组分系列、目标物性、专利和学位稿。",
    "limitations": [
      "待查新的物理假设。新颖性、稳定性与可合成性待验证。"
    ],
    "ideas": [
      {
        "id": "ge-sn-kagome-domain-wall",
        "title": "Ge 取代 Sn 对 Co₃₊ₓSn₂₋ₓS₂ 磁畴动态的影响",
        "material": "Co₃₊ₓ(Sn₂₋ₓ₋ᵧGeᵧ)S₂。设 Ge 进入 Sn 位，名义等价；两个 Sn 位偏好、与富 Co 反位耦合及有效载流子计数未知。",
        "evidenceLevel": "母文公开接收稿图1、4–5、Methods 和 SI。x=0.075 的磁畴对比和霍尔残量在磁翻转场区相关。DFT 将显著 DMI 归给面外 Co/Sn 反位。",
        "question": "当实测富 Co 程度和反位占据可比时，低量 Ge 是否能通过调节层间局域键长改变扫速敏感的畴壁响应？",
        "prediction": "假说是有效收缩的层间配位使面外反位附近交换约束增强，较慢扫场仍保留畴翻转前的响应，峰场或弛豫时间随实测 Ge 与局域键长有序变化。反方向趋势可能表明 Ge 优先改变交换刚度、S 配位或磁畴钉扎。",
        "basis": "同族 Ge/Sn 有相同名义价电子数，Ge 共价尺度较小，p 轨道更局域且原子 SOC 较弱。相同位点和假设价态下它提供有别于 Sb 或 In 的近等电子干预。保持 Co Kagome 3d 骨架是待核条件。电负性与 p–d 杂化仍可能改变载流子和反常霍尔背景；若 Ge 进入不同配位或有 Ge–S 竞争相，化学压力无从单独归因。没有假设注入 4d/5d 磁性离子或确定了 DMI 数值。",
        "difference": "已有 S/Se 与 Sn/Sb、Sn/In 的相关化学调控。本设想比较体相低 Ge、匹配实际 Co 位占据和扫场历程，区别于无匹配的单一成分霍尔或仅表面替换。",
        "plan": [
          "先按母相公开自助熔剂路线制备母体、富 Co 对照和两档名义低 Ge，至少检查两处同炉晶片。",
          "在粉末衍射和单晶取向下检查第二相和层间结构，WDS 定量 Co/Sn/Ge/S 与片内梯度；有必要再用联合衍射或局域结构测量约束占位。",
          "只在相纯和成分匹配后，同片比较 4.2 K 磁化、面外霍尔与等候时间下的多视野 MFM，至少复做两个匹配扫速。"
        ],
        "controls": [
          "母体 x=y=0、x 偏离但 y=0、只加 Ge 的低点与交叉组分。Ge 名义端元仅用作查相或核竞争相。所有样片使用共同磁场历史与可比几何。"
        ],
        "falsifiers": [
          "未找到均匀受控的实测 Ge 或 Co 反位占据随 y 大变时停止比较磁畴机制。",
          "在相和占位约束成立时，若键长变而等速响应的峰场、弛豫时间与母体完全重合，所提几何控制受限。"
        ],
        "feasibility": "可先用真空封装晶体生长、粉末衍射、WDS 与磁输运筛选；只有组分和霍尔细节重现后才排多批低温 MFM。",
        "risks": "竞争 Ge–S 相、偏析、反位差和多相 Hall；固溶、稳定性及新颖性尚未确认。",
        "nextStep": "制备 x≈0.075 对照与两个名义低 Ge 点，定量实际成分和相，先完成可重复的速率依赖 Hall。",
        "queries": [
          "2026-12-07｜Co3Sn2S2 + Ge germanium Co3Sn2-xGexS2 kagome",
          "2026-12-07｜Co3Sn2S2 Ge antipsite domain wall Hall bulk arXiv",
          "2026-12-07｜Co3Sn2S2 germanium site:patents.google.com；shandite Co Sn Ge sulfide dissertation"
        ],
        "remainingChecks": [
          "核查到公开论文、预印本、德文结构学位稿及公开专利。等价化学式、不同语种晶体结构数据库与完整专利族仍待系统复查。"
        ],
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "priorArt": [
          {
            "title": "Ge 等表面替换与 p–d 杂化",
            "url": "https://www.nature.com/articles/s41467-023-40942-2",
            "overlap": "表面电子态与计算替换的近邻，不能替代体固溶、反位控制与低温磁畴联合实验。",
            "access": "公开正文"
          },
          {
            "title": "Shandite 结构化学学位论文",
            "url": "https://epub.uni-regensburg.de/33960/1/Wenjie%20Yan%20Uni%20Regensburg%20Dissertation.pdf",
            "overlap": "含 Se 系列及结构近邻。",
            "access": "公开仓储相关章"
          },
          {
            "title": "Co₃Sn₂S₂ 热电转换专利",
            "url": "https://patents.google.com/patent/JP2024136094A/en",
            "overlap": "原母体为候选热电材料。",
            "access": "公开专利说明"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "S/Se 作为全新替换方案",
        "url": "https://www.nature.com/articles/s42005-026-02863-6",
        "reason": "已有相近 S/Se 化学系列，改检体相 Sn 位低 Ge 与独立扫速控制。"
      }
    ]
  },
  {
    "date": "2026-12-04",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-04",
    "scope": "母相、P/As端元、固溶式、压力与电输运弛豫的论文、预印本、专利及学位限定检索。",
    "limitations": [
      "待查新的物理假设。相稳定性、固溶、可合成性及新颖性未确认。"
    ],
    "ideas": [
      {
        "id": "eucd2-p-as-pressure-relaxation",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "EuCd₂(P₁₋ₓAsₓ)₂ 的组成与高压电输运弛豫",
        "material": "EuCd₂(P₁₋ₓAsₓ)₂。设计 As 占据配位等价的 P 位，按 Eu²⁺、Cd²⁺ 和三价阴离子作形式计数。As 的真实占位、Cd 缺位和低掺杂互溶范围未知。",
        "evidenceLevel": "已读母体 arXiv:2612.04864v1 主文图1–6和SI。约4.5 GPa 后出现开放I–V，5.7 GPa 的最大弛豫时间近0.3 s，约0.5 T抑制回线；室温高压衍射至约15 GPa未见结构转变。",
        "question": "低量 P/As 替换若改变层间距，电记忆的压力阈值与外压诱导的磁竞争可否用同一结构变量描述？",
        "prediction": "定性假说：如果 As 使平均层间几何膨胀、实际 Cd 空位与载流子浓度接近母体，并且局域交换仍属同一竞争族，开放回线的出现将移向更高静水压力。若按实测层间距重标后仍系统分离，则同一化学压力变量解释失败。",
        "basis": "文献事实：两端元属于三方 EuT₂Pn₂ 结构族，已有端元声子谱与 EuCd₂As₂ 高压磁性工作。物理类比：P与As同族同价，As共价尺寸较大且4p更延展，可改变 Cd–Pn 键长、键角、Eu层间交换及 p–d 混成；形式价电子计数不变，但真实载流子可能被 Cd/Eu 缺位改变。较重的 As 提高配体 SOC 的可能性、交换符号和带位置都需实测；不直接替换 Eu，保留局域矩网络，避免把磁性稀释与化学尺寸同时引入。平均 P−3m1 结构不保证局域环境相同，随机占位也可能增宽弛豫。竞争相、互溶限、内应力和实际稳定性仍未知。",
        "difference": "端元比较、常压磁噪声和砷端高压磁结构均已报道。这里用实测 x 与层间距对照压力阈值、回线幅值及 τ，以同片多压力和相同电流几何检验化学压力描述的边界。",
        "plan": [
          "先复核已公开两端元的生长方法和本实验室对 Cd/As 材料的设备条件。母体和两个低名义 As 点各做独立重复小批，砷端作结构和磁性比较。",
          "用粉末/单晶 XRD、Laue 和截面 WDS 同时查平均空间群、晶格尺度、As 均匀性及 Eu/Cd 偏离；看富 Cd 或 Eu 的竞争相与空间偏析。常压温变磁化和 Hall 作筛选。",
          "对通过结构和成分筛选的晶体先用同片常压四端基线，再同标尺和准静水介质完成 4–6 GPa 区间扫描。固定温度、电流振幅及磁场协议，测频率响应、I=0 等待脉冲与引线互换。必要时扩压，先报告实际压力和无可辨回线的灵敏度。"
        ],
        "controls": [
          "EuCd₂P₂ 母体、EuCd₂As₂ 端元与两档低量实测固溶样，匹配实际 Cd 含量和常压载流子尺度。",
          "母体和固溶体分别测无场、抑制场与空回路；每个样测升降压及两组电压端，比较相同耗散下的回线。"
        ],
        "falsifiers": [
          "若 As 不在 P 位、出现两相或明显成分偏析，暂停用组分阈值解释。",
          "若层间距增大而回线阈值下降，或按层间距匹配仍不能使 τ 归并，简单化学压力假说受限。",
          "若阈值随 Cd 缺位或接线更强地改变，先验证载流子和几何效应。"
        ],
        "feasibility": "常规衍射、WDS、PPMS/MPMS 可完成筛选。核心判别需要带多电极和压力校准的 DAC、低噪声电源、磁场及低温。设备和材料条件不足时止于结构与常压筛选。",
        "risks": "As/P分配不均、Cd 缺位和损失、砷端电子结构不同，压力梯度、接触漂移或热回线可能掩盖趋势。稳定性、可合成性、新颖性均待核。",
        "nextStep": "先在母体同片复测高压回线的压力和频率依赖，并在两档低 As 批次得到可量化的实际保有量。未证单相均匀之前暂缓分配高压机时。",
        "queries": [
          "2026-12-04｜EuCd2(P1-xAsx)2 OR EuCd2P2-xAsx OR EuCd2As2-xPx magnetoresistance pressure",
          "2026-12-04｜EuCd2P2 EuCd2As2 solid solution P/As substitution pressure electrical memory relaxation",
          "2026-12-04｜arXiv EuCd2Pn2 chemical pressure P As Cd vacancy",
          "2026-12-04｜site:patents.google.com EuCd2P2 EuCd2As2 phosphorus arsenic 及 EuCd2Pn2 dissertation"
        ],
        "remainingChecks": [
          "公开检索见母体、同结构端元、同族近邻研究及相关学位索引。尚未逐项覆盖非英文专利、结构库、化学式变体和未索引论文。实验状态及创新性待确认。"
        ],
        "priorArt": [
          {
            "title": "Pressure-induced intrinsic electrical memory in the magnetic semimetal EuCd2P2",
            "url": "https://arxiv.org/abs/2612.04864v1",
            "overlap": "母体压力下的输运证据。",
            "access": "公开正文和随稿补充"
          },
          {
            "title": "Comparative Raman spectroscopy of magnetic topological material EuCd2X2 (X=P, As)",
            "url": "https://pubmed.ncbi.nlm.nih.gov/35362463/",
            "overlap": "两个端元的声子比较，非本设计的中间组成高压弛豫测试。",
            "access": "公开摘要"
          },
          {
            "title": "Evolution of magnetism, valence, and crystal lattice in EuCd2As2 under pressure",
            "url": "https://doi.org/10.1103/PhysRevB.107.245121",
            "overlap": "纯砷端高压磁性、价态及衍射对照。",
            "access": "APS 公开题录与摘要"
          },
          {
            "title": "Robust magnetic polaron percolation in the antiferromagnetic CMR system EuCd2P2",
            "url": "https://www.nature.com/articles/s41535-026-00859-7",
            "overlap": "母体的磁噪声和 μSR，提供常压相竞争参照。",
            "access": "公开全文相关章节"
          },
          {
            "title": "Chemical pressure due to impurities in trigonal compounds EuT2Pn2",
            "url": "https://arxiv.org/abs/2409.00531",
            "overlap": "明确讨论端元和缺位的化学压力效应。",
            "access": "公开预印本摘要"
          },
          {
            "title": "Crystal Symmetry and Physical Properties of Selected Intermetallic Compounds",
            "url": "https://repository.lsu.edu/gradschool_dissertations/6088/",
            "overlap": "Eu–Cd–As 结构族与 EuZn₂As₂ 近邻学位线索。",
            "access": "公开学位摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 V₃(Si,Ge) 体固溶作为新材料",
        "reason": "既有报告给出了中间组成和 Tc、晶格常数趋势，原固溶路线移除。",
        "url": "https://www.osti.gov/servlets/purl/4931776#page=4"
      }
    ]
  },
  {
    "date": "2026-12-03",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-03",
    "scope": "母相、K/Rb端元、固溶式、层间磁关联的公开文献、学位和专利限定检索。",
    "limitations": [
      "待查新的物理假设。稳定性、可合成性、互溶和新颖性均待验证。"
    ],
    "ideas": [
      {
        "id": "rb-k-nickel-selenite-interlayer-correlation",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 3,
        "title": "(Rb₁₋ₓKₓ)₂Ni(SeO₃)₂ 中磁各向异性和层间相关的组成依赖",
        "material": "(Rb₁₋ₓKₓ)₂Ni(SeO₃)₂。假设K⁺占Rb⁺间隔位，保留八面体Ni²⁺与Se(IV)亚硒酸根。真实占位、互溶区和缺陷待测。",
        "evidenceLevel": "已读母文 arXiv:2612.03536v1 的结构、Methods、μSR、单晶和粉末中子及随稿层无序模型。Rb端300 K c=19.3614(3) Å，1.5 K磁散射沿c*弥散。先前K端的结构与磁各向异性、Rb端的相图已有独立论文。",
        "question": "在保留R−3m平均骨架和Ni含量的前提下，沿K/Rb组成变动，层间相关长度是否在各向异性变号前已改变？随机化学无序能否与平均间隔尺寸效应区分？",
        "prediction": "本站假说是低量K提高平均层间几何压缩，若未增加结构层错，可使磁散射沿L的最大值及峰宽发生可辨变化，并可能提升层间相关。单离子各向异性可持续保留Rb端型；若相关长度只跟各向异性变号关联，几何路径的独立作用减弱。",
        "basis": "文献事实：两端元为相同平均三方结构，K端c轴更短。物理类比：同配位K⁺较小，Rb⁺/K⁺闭壳同价，无需名义电荷补偿，也不直接稀释Ni²⁺磁矩。此项优于以异价离子或3d/4d/5d替换Ni，后者会同时改变局域矩、SOC和价电子。K/Rb电负性及局域配位的差别仍可改变Ni–O及长程交换，三角几何可能继续抵消层间相位锁定。无序、占位、Ni/Se缺陷和竞争相都是未知量。",
        "difference": "K、Rb端元及两端磁各向异性差异已有报道。本项的具体检验是配对中子核峰和磁峰，将实际组成、磁各向异性与沿L相关长度分开扫描，关注是否在各向异性翻转之前改变。",
        "plan": [
          "以母相配方作起点做母体、两个低名义K的重复小批，以及K端公开工艺对照。按设备规范处理硒盐体系，首轮先核相和均匀性。",
          "粉末XRD排除二聚体K₂Ni₂(SeO₃)₃、NiSeO₃及两端元混相。单晶精修和截面K/Rb元素定量给占位、实际x和层错。",
          "同取向比较H∥ab与H∥c磁化、热容，并在母体及实际均匀的中间样上做同Q范围、基底温度和分辨率的中子L扫描。若只有粉末设备，先筛低温热力学和各向异性。"
        ],
        "controls": [
          "纯Rb、纯K端元与至少两档低K实测组成。相同温场方向、样品形状、冷却路径和低温中子背景。无取代样另做结构压力或可控应变参照以区分化学无序。"
        ],
        "falsifiers": [
          "若两相共存或K不能进入Rb位，停止用固溶解释。",
          "若平均c轴随x减小且核散射干净，但磁相关长度不增强，压缩增强层间相干的简单假设受限。",
          "若核与磁弥散随x同步变宽，先考虑结构层错和组分不均；若仅在各向异性变号后磁相改变，优先考虑单离子项。"
        ],
        "feasibility": "常规密封生长、衍射、WDS与PPMS/MPMS可完成初筛。区分层间相关需要有低温中子机时及合适体积的单晶。",
        "risks": "溶解度间隙、K/Rb偏析、竞争亚硒酸盐、微小层错产生假弥散、不同尺寸导致中子分辨限制。稳定性和磁趋势均待证。",
        "nextStep": "先确定两端元在各自热史下的相纯基线，再筛两档分别实测的低K样。若未证单相且均匀，暂缓申报中子机时。",
        "queries": [
          "2026-12-03 | Rb2Ni(SeO3)2 K2Ni(SeO3)2 solid solution triangular interlayer",
          "2026-12-03 | (Rb,K)2Ni(SeO3)2 OR Rb1-xKx nickel selenite magnetic",
          "2026-12-03 | potassium rubidium nickel selenite dissertation patent",
          "2026-12-03 | site:patents.google.com nickel rubidium potassium selenite",
          "2026-12-03 | arXiv:2610.21154 PDF 内检索 solid solution 与 substitution"
        ],
        "remainingChecks": [
          "有限检索核到端元、竞争相、相关学位和近邻专利。尚未覆盖所有语言、晶体结构数据库及专利全文权利项，未见的同义式仍须检查。",
          "互溶、实际占位、稳定性及新颖性未确认。"
        ],
        "priorArt": [
          {
            "title": "Two-Dimensional Magnetic Order with Vanishing Interlayer Coherence in a Spin-1 Triangular-Lattice Antiferromagnet",
            "url": "https://arxiv.org/abs/2612.03536v1",
            "overlap": "母体实验证据。",
            "access": "公开正文和随稿SI"
          },
          {
            "title": "K2Ni(SeO3)2: A Perfect S = 1 Triangular-Lattice Antiferromagnet with Strong Geometric Frustration and Easy-Plane Anisotropy",
            "url": "https://doi.org/10.1021/acs.cgd.3c00386",
            "overlap": "已制备K端，易面磁各向异性。",
            "access": "公开题录或摘要"
          },
          {
            "title": "Modified anisotropy and distinct phase diagrams in the nearly isotropic S=1 triangular-lattice antiferromagnet Rb2Ni(SeO3)2",
            "url": "https://arxiv.org/abs/2610.21154",
            "overlap": "Rb端单独研究，比较K端及各向异性差别。",
            "access": "公开稿题录及关键词查找"
          },
          {
            "title": "Magnetism in the S=1 triangular dimer lattice antiferromagnet K2Ni2(SeO3)3",
            "url": "https://doi.org/10.1103/PhysRevB.109.224413",
            "overlap": "K端相关竞争相和不同Ni拓扑。",
            "access": "公开题录或摘要"
          },
          {
            "title": "Cristallochimie de Nouveaux Composés d’Oxyde du Se4+ et du Se6+",
            "url": "https://pepite-depot.univ-lille.fr/LIBRE/EDSMRE/2015/50376-2015-Kovrugin.pdf",
            "overlap": "学位论文中的Ni亚硒酸盐，与本拟议碱金属固溶不同。",
            "access": "公开学位论文索引"
          },
          {
            "title": "Rubidium nickel sulfate hexahydrate crystal for ultraviolet light band filter",
            "url": "https://patents.google.com/patent/CN101476158A/en",
            "overlap": "近邻词命中，硫酸根水合物。",
            "access": "公开专利摘要及权利项"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将K₂Ni(SeO₃)₂与Rb₂Ni(SeO₃)₂两个已知端元作为新材料",
        "reason": "两端元均有晶体和磁性证据，保留对中间实际组成、层间相关和各向异性的区分。",
        "url": "https://doi.org/10.1021/acs.cgd.3c00386"
      }
    ]
  },
  {
    "date": "2026-12-02",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-02",
    "scope": "在公开论文、预印本、学位线索及专利网页限定检索Eu–Cu–Zn–Cd–As互生系列。",
    "limitations": [
      "待查新的物理假设。合成、位点、稳定性及新颖性仍需验证。"
    ],
    "ideas": [
      {
        "id": "eu3446-cd-zintl-spacer",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "Eu₃Cu₄(Zn₁₋ₓCdₓ)₄As₆ 的 Zintl 层间距与磁各向异性",
        "material": "Eu₃Cu₄(Zn₁₋ₓCdₓ)₄As₆，低x。假设Cd²⁺主要替换四配位Zn²⁺。实际占位和价态待测，保留Eu、Cu和As的名义计量。",
        "evidenceLevel": "已读母文 arXiv:2611.38671v1 的II节、图1–6、表I及S1–S3、S7。表I给出R−3m互生结构，3446为一个Cu–As导电块和两个Zn–As Zintl块。磁化、热容、输运有低温异常，Eu倾斜为归属。",
        "question": "保留同一1∶2块层周期和Eu占位时，增大Zn–As层局域配位尺寸是否会改变Eu层间交换和净磁矩，同时较少改变Cu–As主导的金属通道？",
        "prediction": "若Cd确实进入Zn位，预期该块的平均M–As键或厚度升高。本站假说是层间磁耦合的可辨特征比相内电输运更敏感，磁场再取向特征或低场净矩相对于Eu含量出现连续变化。改变方向须由实测决定，三维交换受键角和导电电子调制。",
        "basis": "文献事实是母体的块层结构与磁输运，EuZn₂As₂、EuCd₂As₂均有CaAl₂Si₂型块层实例。物理类比采用同族d¹⁰、名义二价的Zn和Cd，四配位下Cd尺寸更大，4d更延展，局域电负性、共价性及SOC也可能变。区别于用异价掺杂直接调载流子、或换Eu造成磁稀释，这里优先扰动间隔块而保留Eu矩和Cu链。RKKY路径、欧姆载流迁移率与键角也可能随Cd变化，因此需要成分和Hall对照。",
        "difference": "已知EuCd₂As₂、EuZn₂As₂是端元块的参照。实验问题限定在3446的同一超周期下做低量Zn位替换，比较阻隔层和金属层的变化。母文未给这个固溶系列的可执行验证。",
        "plan": [
          "先测母体同炉重复的WDS、单晶超结构及块层厚度；将低名义Cd组与零Cd组同炉条件筛选，使用有资质的晶体生长设备，保留籽片和助熔剂沉淀分析。",
          "用WDS/SEM从表面到截面检查偏析，以SCXRD或能谱分辨精修Cd位点和层距，用粉末衍射筛掉1212、EuCd₂As₂、Eu₂Cd₂As₃及残余助熔剂。只有相和占位核验后，对同批取向片测磁化、交流磁化、热容及Hall。",
          "有微观测量条件时比较母体、低占位样的有序波矢及Eu矩；必要时再对实际结构进行交换趋势的定性计算。"
        ],
        "controls": [
          "x=0母体及两档低名义Cd；EuZn₂As₂、EuCd₂As₂端元块；同批相纯1212用于误入结构识别；同形状方向、相同Pb背景和残余电阻处理。"
        ],
        "falsifiers": [
          "Cd不进Zn位、相分离或改变超周期则停止以化学压力解释。",
          "实际占位可证而M–As几何与层间距无可重复变化，将削弱尺寸驱动假设。",
          "若磁参数的变化完全跟随Hall载流代理或残余电阻，应优先检验缺陷和交换载流路径；若独立控制后磁性无超出误差的变化，则限定低量Cd对层间磁性的可调范围。"
        ],
        "feasibility": "需适用的有色金属助熔剂设备、含As和Cd材料的额定工艺条件、显微WDS、SCXRD和低温磁输运。先做相筛选，减少高压设备需求。",
        "risks": "Cd挥发、与Pb助熔剂分配、位点反占、Eu价态或As亏损、多种竞争相及堆垛错层。相稳定、有效互溶区和实际各向异性尚未知。",
        "nextStep": "先将母体的两种块层距离及衍射指标建立为放行基准。进入磁输运前，确认实际Cd量随名义输入变化并且多片晶体同质。",
        "queries": [
          "2026-12-02 | Eu3Cu4Zn4As6 Cd / Eu3Cu4Cd4As6 arsenide",
          "2026-12-02 | EuCu2CdAs2 Eu3Cu4Cd4As6 Eu Cu Zn Cd As intergrowth patent dissertation",
          "2026-12-02 | Eu(Zn,Cd)2As2 EuZn2As2 EuCd2As2 solid solution",
          "2026-12-02 | EuCd2As2 arsenide crystal site:patents.google.com OR site:edu"
        ],
        "remainingChecks": [
          "公开检索见母体、两个已知端元块与竞争相。学位和专利仅作搜索引擎有限覆盖，专利分类、各语种同义式、相图、全文各权利项和晶体数据索引仍待核。",
          "尚未稳定制备、精修、计算或测量该固溶系列。"
        ],
        "priorArt": [
          {
            "title": "Stacking-ratio-tuned interlayer coupling in EuCu2ZnAs2 and Eu3Cu4Zn4As6 intergrowths",
            "url": "https://arxiv.org/abs/2611.38671v1",
            "overlap": "直接母体及其层状互生证据。",
            "access": "公开正文与随稿SI"
          },
          {
            "title": "Canted antiferromagnetic order in EuZn2As2 single crystals",
            "url": "https://www.nature.com/articles/s41598-022-19026-6",
            "overlap": "Zn端元块及微观磁结构。",
            "access": "公开摘要"
          },
          {
            "title": "Unusual electrical and magnetic properties in layered EuZn2As2",
            "url": "https://arxiv.org/abs/2202.05884",
            "overlap": "提供相同家族中Zn与Cd参照。",
            "access": "公开摘要"
          },
          {
            "title": "New ternary phosphides and arsenides. Syntheses, crystal structures, physical properties of Eu2ZnP2, Eu2Zn2P3 and Eu2Cd2As3",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S0022459613003216",
            "overlap": "Eu₂Cd₂As₃竞争相已有制备。",
            "access": "公开摘要"
          },
          {
            "title": "Ternary Rare-Earth Coinage Metal Arsenides",
            "url": "https://tud.qucosa.de/landing-page/?tx_dlf%5Bid%5D=https%3A%2F%2Ftud.qucosa.de%2Fapi%2Fqucosa%253A24376%2Fmets",
            "overlap": "稀土Cu/As相的学位资料，覆盖不同组成。",
            "access": "学位仓储摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把EuCd₂As₂作为新材料",
        "reason": "端元块已知。保留3446互生相内低Cd替换和固定周期的比较。",
        "url": "https://www.ornl.gov/publication/unusual-electrical-and-magnetic-properties-layered-euzn2as2"
      }
    ]
  },
  {
    "date": "2026-12-01",
    "schemaVersion": 1,
    "reviewedAt": "2026-12-01",
    "scope": "以本期实际读过的EuTaO₃外延母体为起点，按母/端元、固溶系列、磁输运、专利和学位检索。",
    "limitations": [
      "待查新的物理假设。已完成定性推演，候选未合成、未计算、未测量；尚未确认稳定性、可合成性与新颖性。"
    ],
    "ideas": [
      {
        "id": "eutao3-sr-eu4f-dilution",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "Eu₁₋ₓSrₓTaO₃₋δ 外延膜：等价A位稀释，检验局域4f磁矩与5d输运的耦合",
        "material": "Eu₁₋ₓSrₓTaO₃₋δ，x低量组成梯度；Eu²⁺→Sr²⁺名义等价A位稀释，Ta的实际平均价态、δ、占位及氧非计量可能不相同。",
        "evidenceLevel": "关联本期第1篇 arXiv:2611.35924v1，2026-11-30公告，12月1日阅读主文图1–4及S1–S9。EuTaO₃外延膜显示约3 K Curie–Weiss外推温标、低温电阻下降、与Eu磁化相关Hall；GSO与LSAT样品实际结晶质量不同，Ta多价来源尚不能唯一确认。",
        "question": "在同厚度、相同应变、实际Ta价态及载流子尽量匹配的前提下，A位稀释局域Eu磁矩是否降低铁磁/异常Hall，而保持Ta 5d金属性？",
        "prediction": "若形成同构A位固溶并维持相近Ta电子状态，Eu密度降低将削弱总磁矩及Eu介导交换；按膜体积或面积归一化的低温AHE幅值可能下降。每个剩余Eu的饱和矩应在误差内保持近母体水平，但Tc及AHE可能因散射或带结构变化出现非单调行为。若AHE在匹配导电性与磁矩下保持或增强，支持不同于简单磁稀释的Ta带、界面或散射机制。",
        "basis": "Eu²⁺和Sr²⁺在钙钛矿A位配位一致时离子尺寸相近，可减少名义化学压变化；Eu²⁺为4f7局域矩，Sr²⁺闭壳无局域磁矩，优于替换会带额外自旋的稀土。Ta4+/5d1是化学计量的形式计数，实际多价和氧缺陷是母文的重要不确定量；Sr替代不保证氧缺陷相同。应分别测实际价态和Hall密度，B位同族Nb替换会同时改变SOC及载流子，暂不作为首次变量。Sr、Eu钙钛矿端元可能面临氧化态和竞争相；不能仅从等价半径推定固溶。",
        "difference": "SrTaO₃的外延及EuTiO₃/其他Eu氧化物磁输运已有观测；这里限定EuTaO₃母相、A位同价稀磁及匹配Ta价态和载流量后的Hall-磁矩标度关系。未主张SrTaO₃或全部Eu–Sr–Ta–O为新材料。",
        "plan": [
          "先准备x=0与两档低名义Sr配比的靶和同批同基底试膜，保持膜厚、PLD参数相同；分开检验靶相、实际Sr/Eu/Ta比例、氧含量、RSM及两相分离；RHEED和摇摆曲线验证外延后才进一步低温测量。",
          "在GSO或其他低背景绝缘基底做电输运，并选择磁性空白可扣除的相同或匹配基片做磁化；定量非溅射XAS/低损伤谱及Hall，按真实体积和Eu数分别归一化。比较磁矩、Tc、σxx、AHE的场温标度，单独检查小驼峰是否可由多回线/多带拟合。",
          "若有计算资源，可先用多个A位占位构型及氧缺陷对比局域结构和磁交换；需先确定相稳定，不能预设能量及Tc。"
        ],
        "controls": [
          "EuTaO₃母膜；至少两档低Sr；已有或可获得的SrTaO₃端元结构/输运对照；裸基片同热史；固定膜厚、同向基底、氧条件组及实际占位；重复外延。"
        ],
        "falsifiers": [
          "如出现Sr偏析、非晶或明显不同相、Ta价态与载流子无法匹配，停止将数据归因于A位磁稀释。",
          "同等Ta状态和结构下若总体磁矩及低温AHE不随Eu含量下降或出现强反向趋势，则否定简单局域Eu磁矩控制图景。",
          "若Hall差只随σxx而变化，不能当作直接证明磁交换变化；若从裸基片也得到类似信号，先排除界面导电。"
        ],
        "feasibility": "合适的多靶或组成靶PLD、RHEED/XRD、实际成分与非损伤价态表征、低于3 K的磁输运有需求。先筛相、结构和价态，失败及时停止。",
        "risks": "多价Ta、Eu氧化为三价、A位偏析、竞争相和氧非计量可能联动；极低温测量及磁基底背景可能干扰。",
        "nextStep": "核查Eu–Sr–Ta–O相关相图、既有固溶和薄膜专利后先制少量低Sr样品，只有证实同构及匹配载流条件才开展磁量测。候选未合成、计算、测量。",
        "queries": [
          "2026-12-01: \"EuTaO3\" \"SrTaO3\" solid solution Eu Sr tantalate ferromagnet perovskite",
          "2026-12-01: \"EuTaO3\" ferromagnet epitaxial films Eu Sr substitution",
          "2026-12-01: Eu1-xSrxTaO3 Eu Sr tantalate solid solution perovskite patent",
          "2026-12-01: \"europium\" \"strontium\" \"tantalate\" EuTaO3 (Eu,Sr)TaO3",
          "2026-12-01: SrTaO3 perovskite thin film patent thesis hybrid molecular beam epitaxy"
        ],
        "remainingChecks": [
          "已查公开母文、SrTaO₃外延会议与研究、Sr–Ta–O专利和钙钛矿学位仓储；尚未穷尽相图、同义组成数据库、专利全文同等权利项及未公开学位全文。",
          "未确认Eu/Sr固溶、Ta价态、氧空位和相稳定；不能保证该配比可合成或新颖。"
        ],
        "priorArt": [
          {
            "title": "Discovery of 5d transition metal ferromagnet EuTaO3 epitaxial films",
            "url": "https://arxiv.org/abs/2611.35924v1",
            "overlap": "母相外延、混合Ta价与磁输运。",
            "access": "正文及SI"
          },
          {
            "title": "Epitaxial SrTaO3 and Heterostructures Grown by Hybrid Molecular Beam Epitaxy",
            "url": "https://meetings-archive.aps.org/mar/2024/f16/6/",
            "overlap": "SrTaO₃外延金属钙钛矿已经有制备线索；排除端元首创。",
            "access": "公开题录/摘要"
          },
          {
            "title": "Apparatus for forming strontium-tantalum-oxide thin film",
            "url": "https://patents.google.com/patent/US6486047B2/en",
            "overlap": "Sr–Ta–O薄膜既有专利，权利项工艺和化学计量与拟议方案的交集待完整核。",
            "access": "专利摘要、权利项"
          },
          {
            "title": "Surface and Interfacial Studies of Perovskite Oxides Grown by Hybrid Molecular Beam Epitaxy",
            "url": "https://etd.auburn.edu/handle/10415/8120",
            "overlap": "钙钛矿外延与界面控制学位线索；不声称包含该掺杂。",
            "access": "高校学位摘要"
          },
          {
            "title": "Growth control of oxygen stoichiometry in homoepitaxial SrTiO3 films by pulsed laser epitaxy in high vacuum",
            "url": "https://arxiv.org/abs/1602.03820",
            "overlap": "不同PLD条件可影响氧计量，支持分别控制缺陷；非相同Ta体系。",
            "access": "公开题录/摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把SrTaO₃外延薄膜及Sr–Ta–O工艺称作新方向",
        "reason": "已见SrTaO₃外延相关公开研究及Sr–Ta–O薄膜专利，保留特定Eu磁稀释假说。",
        "url": "https://meetings-archive.aps.org/mar/2024/f16/6/"
      }
    ]
  },
  {
    "date": "2026-11-30",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-30",
    "scope": "2026-11-30 回补30日期简报；已搜索母材料、候选式和目标物性、专利及学位线索。",
    "limitations": [
      "待查新的物理假设：候选未合成、未计算、未测量；尚不能确认新颖性、相稳定或固溶度。"
    ],
    "ideas": [
      {
        "id": "twisted-nano3-nb-ta-asymmetric-polar",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "扭转NaNbO₃/Na(Nb₁₋xTa_x)O₃双膜：打破极性拓扑补偿的层间对称性",
        "material": "上膜NaNbO₃；下膜Na(Nb₁₋xTa_x)O₃，低x、Ta⁵⁺名义取Nb⁵⁺B位；保持近匹配相干接口和同厚度，比较对称双膜。",
        "evidenceLevel": "30日发现 arXiv:2611.36781v1正文图1–4。15.2°约1.5 nm莫尔，局域剪切~7%，原子模型两侧拓扑电荷+2与−2，非实测整数。",
        "question": "等角、等厚、相干时，单侧等价B位取代是否改变全厚度极化镜像和拓扑补偿，或整数Q在弱扰动下保持而局部纹理先变？",
        "prediction": "低Ta先改变Nb-O/Ta-O极化位移及剪切-极化响应，预计两侧|P|或旋绕半径不再匹配，而只要P连续且非零、拓扑分区不改变，Q仍可保持±2。随取代/应变达到相变或极化消失才可能改变整数补偿；若两侧极化分布与镜像一致则否定低Ta影响方向。",
        "basis": "Nb⁵⁺/Ta⁵⁺均d⁰且同六配位半径接近，有利于较小失配而调整4d/5d–O共价与软模。不同电负性、键刚度、层间界面配位、AFD八面体倾角影响极化。不能由同族直接推出相同相；Ta端元NaTaO₃、竞争反铁电/铁电相与氧空位、Na挥发均须验证。磁矩稀释并非主要变量。",
        "difference": "已知Na(Nb,Ta)O₃陶瓷及NaNbO₃自由膜。设计差别为单侧Ta稀取代、固定莫尔角、同层厚的化学不对称相干叠层，分离极化局部镜像破缺与整数拓扑变化。",
        "plan": [
          "先做x=0和两低量靶材/薄膜，PLD制同厚度膜，XRD/衍射、实际Ta/Nb和Na/O成分，核不同单层相；再按母文思路释放并15.2°近似扭转，成分兼容性合格才退火。",
          "HAADF/EDX/EELS确认相干和层间扩散；深度分辨原子位移求剪切和极化，和对称母双膜的同条件模型对照，计算Q及局域P最小值；不以图像旋向直接宣称改变整数。"
        ],
        "controls": [
          "对称NNO/NNO、对称双Ta膜、单侧Ta膜的上下翻转、0°无扭角、独立重复；控制厚度、真实角、退火及相。"
        ],
        "falsifiers": [
          "若Ta发生跨层互扩散、晶界/非晶层、不同多型或明显Na亏损，停止将其解释为均匀B位效应。",
          "局部极化若不改变且测量灵敏度足够，否定低Ta局部效应；Q若改变但P方向在核心附近未可靠解析，暂不认定拓扑转变。"
        ],
        "feasibility": "氧化物PLD和膜转移可筛，原子叠层成像、深度重建及模型需合作。",
        "risks": "Ta引发相转换而非微扰，Na迁移，层间扩散或刻蚀/退火失败，模型位移到P的转换依赖材料。",
        "nextStep": "补取主文SI及母文详细膜厚，查相图和膜Ta分布后再测试；先做单膜相稳定性。",
        "queries": [
          "twisted NaNbO3 NaTaO3 NaNb1-xTaxO3 polar skyrmions membranes Ta substitution moire",
          "NaNb1-xTaxO3 Ta substituted sodium niobate antiferroelectric solid solution strain polarization",
          "NaNbO3 NaTaO3 tantalum sodium niobate antiferroelectric patent thesis epitaxial membrane",
          "NaNbO3 twisted membrane polar skyrmion Ta Nb antiferroelectric 2026"
        ],
        "remainingChecks": [
          "已找到陶瓷固溶、单膜相工程及膜学位研究；专利检索未获可确认直接对等权利项，需再查完整权利要求和学位全文；未确认三元薄膜及相干双膜。"
        ],
        "priorArt": [
          {
            "title": "30日扭转NaNbO₃母文",
            "url": "https://arxiv.org/abs/2611.36781",
            "overlap": "图1–4实测位移及剪切与模型拓扑。",
            "access": "v1正文"
          },
          {
            "title": "Structural evolution, dielectric and energy storage properties of Na(Nb1−xTax)O3 ceramics",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S0955221919300901",
            "overlap": "已有x=.2–.8陶瓷与相变化。",
            "access": "公开摘要或题录"
          },
          {
            "title": "Structural selection and phase engineering in NaNbO3 thin films and free-standing membranes",
            "url": "https://iris.uniroma1.it/handle/11573/1769378",
            "overlap": "相、应变、薄膜架构学位线索。",
            "access": "大学仓储摘要"
          },
          {
            "title": "Size-Induced Ferroelectricity in Antiferroelectric Oxide Membranes",
            "url": "https://doi.org/10.1002/adma.202210562",
            "overlap": "已有NaNbO₃自由膜及尺寸驱动极性。",
            "access": "公开摘要或题录"
          },
          {
            "title": "Room-temperature ferroelectricity in NaNbO3 membrane",
            "url": "https://doi.org/10.1038/s41467-026-74642-4",
            "overlap": "已知膜相工程、极性与八面体转动。",
            "access": "公开摘要或题录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将Na(Nb,Ta)O₃陶瓷或自由NaNbO₃膜称为新相",
        "reason": "已有固溶体及膜相工程，限定扭转单侧组成差别。",
        "url": "https://www.sciencedirect.com/science/article/abs/pii/S0955221919300901"
      }
    ]
  },
  {
    "date": "2026-11-29",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-30",
    "scope": "2026-11-30 回补29日期简报；已搜索母材料、候选式和目标物性、专利及学位线索。",
    "limitations": [
      "待查新的物理假设：候选未合成、未计算、未测量；尚不能确认新颖性、相稳定或固溶度。"
    ],
    "ideas": [
      {
        "id": "co-pt-pd-111-nb-magnetic-mirror",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "A1-Co₃₀Pt₇₀₋zPd_z/Nb中保持(111)对称性的等价金属置换",
        "material": "MgO(111)/A1-Co₃₀Pt₇₀₋zPd_z(6 nm)/Nb(30 nm)，z低量原子百分比；Pt/Pd同族，名义替代Pt的无序fcc子晶格，实际有序及分凝未知。",
        "evidenceLevel": "历史材料延伸：26日公告 arXiv:2611.33717v1，29日补读正文图1–5和Methods；0/60/120/180°非互易，30/90/150°近零、磁化反转换符号。",
        "question": "保持A1(111)及垂直剩磁时，用较弱SOC的Pd稀替Pt能否削弱归一化二极管幅值，同时保留晶体磁镜轴零点？",
        "prediction": "若三重磁镜对称保持，零点和60°反号应保持；在相同磁化和Nb参数下预期三重谐波幅值降低。若幅值不降或增强且边缘、磁矩相近，则更支持涡旋边缘势与散射而非简单SOC控制。",
        "basis": "Pt 5d与Pd 4d同族名义价电子接近，金属半径相近，SOC降低是定性类比；Pd也可受Co诱导极化，交换、界面势与PMA可能改变，不能断言磁矩保持。A1无序固溶允许局部键长变动；若出现有序L1₁或相分离，磁镜对称也会改变。",
        "difference": "CoPt/CoPd外延及Co/Pd/Pt非对称多层已有研究；这里是保持名义Co含量的A1三元层与Nb，分离等价置换对SDE角相位和幅度的作用。",
        "plan": [
          "先用共溅射制z=0、两低Pd量的试片，HR-XRD面内方位及相、XRR厚度、EDS或独立成分、AHE/MOKE磁性。仅当保持A1和垂直磁化时做Nb叠层。",
          "同片布置7方向桥，测同T/Tc及正负剩磁、零场与场扫，拟合三重角谐波；同宽度和边缘粗糙度，二次谐波/低温磁通成像辅助判机制。"
        ],
        "controls": [
          "z=0母体、两档低Pd、富Pd端元仅作相/磁性参考、Nb对照；保持实际Co比例及Nb厚度，匹配磁化、Tc、桥形。"
        ],
        "falsifiers": [
          "无(111)A1或磁化倾斜，停止据SOC直接比较。",
          "实际名义对称轴零点消失或角相位随器件变化则否定对称性保持；定标后幅值不降低则否定SOC单调方向。"
        ],
        "feasibility": "常规多靶溅射及XRD可筛，需5 μm微加工、低温输运和磁场标定。",
        "risks": "Pd/Pt偏析、不同有序度与PMA、界面散射和涡旋钉扎改变。",
        "nextStep": "先核三元外延合金的相图和专利覆盖；不把稀置换当成已验证设计。",
        "queries": [
          "CoPt Pd CoPtPd CoPd Nb superconducting diode symmetry vortex interface alloy",
          "CoPtPd (111) CoPt Pd thin film magnetron SOT anisotropy",
          "CoPtPd superconducting Nb diode patent thesis",
          "CoPtPd magnetic alloy patent CoPt Pd sputtered perpendicular magnetic anisotropy thesis"
        ],
        "remainingChecks": [
          "查到公开论文、专利与学位搜索线索，未穷尽三元无序外延和专利权利要求；未完成定量SOC或磁性计算。"
        ],
        "priorArt": [
          {
            "title": "26日CoPt/Nb母文",
            "url": "https://arxiv.org/abs/2611.33717",
            "overlap": "三重角选择及磁化控制。",
            "access": "v1正文"
          },
          {
            "title": "Structure Analysis of CoPt and CoPd Alloy Thin Films Formed on MgO(111)",
            "url": "https://www.jstage.jst.go.jp/article/msjmag/36/6/36_1210R003/_pdf",
            "overlap": "已知二元(111)合金，PMA和有序结构依赖沉积条件。",
            "access": "公开论文"
          },
          {
            "title": "Artificial magnetic material with bulk spin-momentum coupling",
            "url": "https://pure.korea.ac.kr/en/publications/enhanced-perpendicular-magnetocrystalline-anisotropy-energy-in-an/",
            "overlap": "Co/Pd/Pt多层已有PMA讨论。",
            "access": "公开摘要或题录"
          },
          {
            "title": "Enhanced controllable triplet proximity effect in superconducting spin valves",
            "url": "https://arxiv.org/abs/2404.12950",
            "overlap": "Nb/Pt/Co/Pt邻近效应已有研究。",
            "access": "公开摘要或题录"
          },
          {
            "title": "磁性合金PMA学位研究",
            "url": "https://docnum.univ-lorraine.fr/public/DDOC_T_2015_0091_LAMBERT.pdf",
            "overlap": "CoPt与Co/Pd多层的近邻磁性背景。",
            "access": "学位PDF搜索片段"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "用Co/Pd/Pt层状结构增强PMA",
        "reason": "已存在公开实验；排除此泛设计。",
        "url": "https://pure.korea.ac.kr/en/publications/enhanced-perpendicular-magnetocrystalline-anisotropy-energy-in-an/"
      }
    ]
  },
  {
    "date": "2026-11-28",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-30",
    "scope": "2026-11-30 回补28日期简报；已搜索母材料、候选式和目标物性、专利及学位线索。",
    "limitations": [
      "待查新的物理假设：候选未合成、未计算、未测量；尚不能确认新颖性、相稳定或固溶度。"
    ],
    "ideas": [
      {
        "id": "ca-ybco-lu-spacing-fixed-p",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "固定空穴浓度的 Ca-YBCO：少量 Lu 置换 Y，测试层间距对近赝能隙 CDW 的作用",
        "material": "(Y₀.₈₈₋zLu_zCa₀.₁₂)Ba₂Cu₃Oᵧ，低z；名义Lu³⁺占Y³⁺位，Ca²⁺保持0.12，调氧实现p匹配。实际位点与互溶未知。",
        "evidenceLevel": "母文2026-11-28 Communications Physics，图1–4、Methods及SI S1–S6已读。p≈0.20相关长度12.6 Å、p≥0.205未见温变峰；p系统误差可能达0.005–0.01。",
        "question": "固定空穴浓度、Ca占位与链氧有序后，Lu导致的结构化学压力能否使短程平面CDW的相关长度及赝能隙附近减弱边界改变？",
        "prediction": "如果Lu³⁺进入Y位且使双层附近晶格收缩，预期CDW相关峰在相同p、同T/Tc下进一步变宽、相关长度缩短（局域化学压和混合位点应变可能降低平面相干）。若变窄则支持压缩增强关联的反向机制；如只有p显著变化则不能判定化学压力。",
        "basis": "Lu³⁺和Y³⁺等价、同八配位Lu较小，4f满壳基本无局域矩；比Ho等强磁矩稀土更适合分离几何因素。CuO₂面与Cu–O链电荷平衡由氧和Ca共同控制；Lu会改变双层间距、链氧有序、键长/角，晶格收缩不是必然单一轴，也可能发生Lu/Ba错占、Ca偏析。保持名义d电子计数不代表真实p不变。未做计算。",
        "difference": "已知RBCO稀土端元、Ca–Lu共掺及123专利；候选创新问题限定在近p*、同Ca、独立p与氧链标定后的双层间距–CDW关联，不把混合稀土化学式称作新。",
        "plan": [
          "用原始顶籽溶液法的母体及两档低Lu样；先核实际Y/Lu/Ca与氧、Laue及粉末/单晶衍射，若不能形成匹配123相先停止。",
          "校准氧、Hall或热电势等p代理及Tc；选择p约0.198–0.205范围同条件，Cu L₃ RSXS统一h、l、能量、温度、背景，报告相同拟合与探测上限。"
        ],
        "controls": [
          "z=0母体、两档z、可取得的Lu/Ca端元结构参照；同氧有序与p、同取向、T/Tc和退火，独立重复晶体。"
        ],
        "falsifiers": [
          "若Lu未占Y位、杂相/链氧有序不可匹配或p误差超过拟比较变化，暂缓归因。",
          "相同p、几何与质量下相关长度不缩短或增长，否定预期方向；若仅Tc改变不能作为CDW证据。"
        ],
        "feasibility": "顶籽生长、氧退火、Laue/WDS/氧计量可先筛；微弱CDW需要共振散射机时。",
        "risks": "Lu/Ca分凝、共晶窗口变化、氧链无序和Tc经验标定误差可能掩盖结果。",
        "nextStep": "先核已有Ca:LuBCO精确组成和相图、稀土取代CDW研究再做少量试晶。",
        "queries": [
          "(Y,Lu)Ba2Cu3O7 Ca doping charge density wave cuprate",
          "Ca doped LuBa2Cu3O7 rare earth Y-Lu CDW pseudogap patent thesis",
          "Lu1-xCaxBa2Cu3O7 overdoping resonant X-ray scattering"
        ],
        "remainingChecks": [
          "已检索公开论文摘要、学位仓储、专利；待完整核Ca-Lu-Y混合相、CDW与专利权利要求。"
        ],
        "priorArt": [
          {
            "title": "当日Ca-YBCO母文",
            "url": "https://doi.org/10.1038/s42005-026-02942-8",
            "overlap": "提供p~0.20附近实证",
            "access": "正文、SI"
          },
          {
            "title": "Charge compensation and optimal stoichiometry in CLBLCO",
            "url": "https://arxiv.org/abs/1211.1298",
            "overlap": "已知电荷补偿及结构和超导耦合。",
            "access": "公开摘要或题录"
          },
          {
            "title": "Resonant X-ray scattering studies of collective electronic states in cuprates and nickelates",
            "url": "https://depositonce.tu-berlin.de/items/88c2e975-0bef-446f-a836-9d4949361be7",
            "overlap": "CLBLCO等价化学替换与charge order研究。",
            "access": "学位仓储摘要"
          },
          {
            "title": "Ca-substituted rare earth-based 123 superconducting single crystal",
            "url": "https://patents.google.com/patent/JP4794095B2/en",
            "overlap": "Ca替换稀土的单晶路线已经存在。",
            "access": "专利文本"
          },
          {
            "title": "Critical doping in high-Tc superconductors",
            "url": "https://patents.google.com/patent/US6784138B2/en",
            "overlap": "R-123及Ca、氧联合调控已有权利线索。",
            "access": "公开专利"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将Ca掺杂稀土RBCO本身称为新材料",
        "reason": "既有文献和专利。",
        "url": "https://patents.google.com/patent/US6784138B2/en"
      }
    ]
  },
  {
    "date": "2026-11-27",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-27",
    "scope": "围绕当日 Ga 催化 SiGe 摘要和2026-07-02公开全文，检索 2H/hexagonal/lonsdaleite SiGeSn、Sn 取代、GeSn、Ga 催化与轴向量子点及近邻专利、学位。",
    "limitations": [
      "待查新的物理假设。今日仅摘要；历史母文正文已读。无本候选的实际合成、计算、测量结果，新颖性及可合成性仍未确认。"
    ],
    "ideas": [
      {
        "id": "hex-sige-sn-ga-axial-dot",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "Ga 催化六方 SiGe 量子点中稀量 Sn 取代 Ge：弹性容纳与光学局限态的竞争",
        "material": "拟制 2H-Si₀.₂Ge₀.₈₋ᵧSnᵧ 轴向富 Ge 段、富 Si 的 2H-SiGe 势垒；y 为稀量名义组成，Sn 实际占位和 2H 稳定性待核。与 Ga 催化的 y=0 对照同尺寸。",
        "evidenceLevel": "当日 10.1021/acs.nanolett.6c04853 仅摘要，报告 Ga 催化及 Ge 最高80%。历史延伸：2026-07-02 DOI 10.1021/acs.nanolett.6c01795 公开正文图1–4已读，约30 nm分支、约50%/80% Ge 势垒/点和可弹性释放的界面，图3给出约15/12 nm与5/4.5 nm两切换界面宽度。",
        "question": "在匹配尺寸且保持 2H 晶体的条件下，稀量 Sn 在富 Ge 点内是否进一步调节光能，并因较大键长增加局部应变及界面组分拖尾？",
        "prediction": "若 Sn 在四配位 Ge 位形成均匀等价固溶，预期相对母点产生更大的局部晶格参数及红移趋势，局域应变分布或组分拖尾可能增宽。红移是依据 GeSn 合金和轨道变化的类比，2H 三元带边仍未知；若同尺寸同应变的点无红移或蓝移，否定该方向。若仅见团簇或不同多型导致的新谱峰，停止宣称固溶。",
        "basis": "Si、Ge、Sn 同属 IV 族，名义价电子保持四个，四配位共价 Sn 半径大于 Ge。较长 Sn–Ge 键可能引起局部化学压力，Sn 的 5p 态及较强 SOC 与 Ge 4p 有区别，价带和导带响应可能不同；不能由原子序数断言带隙。母文细线自由表面能释放界面应变，给予稀取代的物理可能。竞争因素为 Sn 在 Ga 液滴的分配/溶解度、Sn 偏析、立方或金属 Sn、表面态及 Ga 杂质。没有磁矩设计，控制堆垛、对称性与界面应变优先。",
        "difference": "已有六方 SiGe 轴向点、GeSn 核壳及 SiGeSn 生长专利。拟限定无 Au 的 Ga 催化、2H 晶相、富 Ge 段内稀量 Sn 的轴向三元点，联合比较 10–90% 成分宽度、应变和光谱响应，而非将三元化学式本身当作创新。",
        "plan": [
          "先在专用兼容 IV 族外延设备开展 y=0 与两个低 Sn 名义梯度；匹配点长度、分支直径、势垒成分。确认供应与安全条件后再选择工艺窗口。用 EDX/APT 检查是否 Sn 进入富 Ge 段、Ga 残余与金属富集，TEM 衍射和 STEM 检核 2H 堆垛、界面位错与尺寸。",
          "以母文的 10–90% 成分宽度和 GPA 测量几何标定应变；如相纯度合格，低温光谱、激发依赖及寿命和母样同条件比较。先进行结构弛豫、多个 Sn 构型与立方竞争的计算，待稳定性和实际结构后再估算带边。"
        ],
        "controls": [
          "Ga 催化 2H-SiGe y=0；两个稀量组成；无点的同直径 2H-SiGe 线；已知立方 GeSn 或 Sn 富集样仅作识别对照。固定尺寸、势垒成分、激发与表面条件。"
        ],
        "falsifiers": [
          "Sn 未进入预期位置、明显偏析、出现可分辨立方段或金属 Sn 即停止六方三元固溶路线。",
          "满足 2H 和实际组成条件后若晶格未增大、无系统红移或界面宽度没有增宽，则分别否定相应趋势；仅有强度变化不能确定量子点带边。"
        ],
        "feasibility": "先进行小规模外延/计算，结构和成分筛查可早停；Ga 催化设备、Sn 前驱体兼容性、原子分辨 STEM/APT、低温光谱需要合作。尚未获得当日生长参数。",
        "risks": "Sn 难均匀进入亚稳六方晶体；液滴化学与组分突变可能改变，出现相分离、表面态、Ga 掺入；额外成分可能引入失配位错或使可控点几何丧失。",
        "nextStep": "补读今日正式论文图与 SI，查 Ga–Sn–Ge–Si 相平衡和 2H 三元近邻研究，再决定先做小规模结构验证还是计算；暂不建议立项。",
        "queries": [
          "2026-11-27: hexagonal SiGeSn nanowire quantum dot 2H lonsdaleite ternary alloy",
          "2026-11-27: hexagonal GeSn 2H nanowire lonsdaleite tin quantum dot strain Ga catalyst patent thesis",
          "2026-11-27: hexagonal silicon germanium tin ternary lonsdaleite SiGeSn patent nanowire",
          "2026-11-27: Denny Lamon Ga catalyzed hexagonal SiGe nanowires quantum dots Lamon Eindhoven 2026",
          "2026-11-27: Denny Lamon hexagonal SiGe Ga catalyst Eindhoven thesis nanowires"
        ],
        "remainingChecks": [
          "本次查到公开论文正文、题录与专利/学位索引，待穷尽 2H–SiGeSn 同义名、预印本、专利权利要求和完整学位正文。",
          "今日原文未取得；候选未合成、未计算、未测量，不能确认稳定性、可合成性或新颖性。"
        ],
        "priorArt": [
          {
            "title": "Au-Free Hexagonal SiGe Nanowires and Quantum Dots",
            "url": "https://doi.org/10.1021/acs.nanolett.6c04853",
            "overlap": "今日 Ga 催化原始结果，摘要层级。",
            "access": "元数据与摘要"
          },
          {
            "title": "Hexagonal SiGe Quantum Dots in Nanowires",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13384393/",
            "overlap": "7月2日正文已核，含 Au 催化点、界面和弹性分析；不将这些参数当作今日论文数据。",
            "access": "公开正文，图1–4"
          },
          {
            "title": "Kinetic Control of Morphology and Composition in Ge/GeSn Core/Shell Nanowires",
            "url": "https://arxiv.org/abs/1906.11694",
            "overlap": "GeSn 纳米线外壳中 Sn 分布与应变相关；六方截面不证实 2H 晶体。",
            "access": "公开摘要"
          },
          {
            "title": "Method for Growing a Monocrystalline Tin-Containing Semiconductor Material",
            "url": "https://patents.google.com/patent/US20140020619A1/en",
            "overlap": "包括 SiGeSn 的既有生长权利线索，2H 无金轴向量子点的重合范围待逐项核。",
            "access": "公开专利搜索片段"
          },
          {
            "title": "Nanowire and method of fabricating the same",
            "url": "https://patents.google.com/patent/US9431483B1/en",
            "overlap": "涉及 SiGeSn 纳米线，故不声称三元纳米线本身新颖。",
            "access": "公开专利搜索片段"
          },
          {
            "title": "Towards defect-free hexagonal SiGe",
            "url": "https://research.tue.nl/p/en/research-outputs/towards-defect-free-hexagonal-sige",
            "overlap": "六方相与缺陷学位线索，尚未审查整本。",
            "access": "大学仓储题录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把任意 SiGeSn 纳米线或 GeSn 核壳视为新材料",
        "reason": "已存在合金纳米线和三元生长专利及 GeSn 核壳研究，仅保留具体 2H、Ga 催化轴向点的待查新假设。",
        "url": "https://patents.google.com/patent/US9431483B1/en"
      }
    ]
  },
  {
    "date": "2026-11-26",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-26",
    "scope": "限定检索 In₂₋ₓGaₓSe₃、β-In₂Se₃、InGaSe₃、Ga 占位、中心 Se 位移与铁电，同时查相关专利与学位仓储。",
    "limitations": [
      "待查新的物理假设。候选尚未合成、计算、测量；低 Ga 的 β 层状相、可逆偏移和新颖性尚未确认。"
    ],
    "ideas": [
      {
        "id": "beta-in2se3-ga-central-se-switch",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在 β-In₂Se₃ 中做少量 Ga-for-In 取代，检验中心 Se 可逆位移的配位敏感性",
        "material": "In₂₋ₓGaₓSe₃，稀量 x。名义 In³⁺→Ga³⁺等价取代；若保持 β，In 原为八面体。Ga 是否进入该位及是否诱发异相未知。",
        "evidenceLevel": "母文 arXiv:2611.33405v1 图1、Methods、补图3–8；两电场写入态的中心 Se 面外位移分别约 +3.0±0.4 pm 与 -2.4±0.6 pm。",
        "question": "在相、膜厚和平均应变匹配后，八面体配位中少量 Ga 是否使五原子层内可逆位移在空间上更不均匀？",
        "prediction": "若 β 骨架保留且 Ga 真占 In 位，预测低 x 使跨多个五原子层的平均可逆位移减小、局部位移分布加宽，结构可逆分量与电学 PUND 的变化需分别检验；若平均反增且厚度、应变和相均匹配，则支持局部化学压力稳定极性这条相反机制。",
        "basis": "名义 +3 等价、有效价电子数不变，Ga³⁺同六配位半径小于 In³⁺。已报道 Ga 在缺陷纤锌矿型 In–Ga–Se 中偏好四面体；在 β 的八面体骨架中这种竞争可能局域打断中心 Se 的统一位移。Ga–Se 成键及局部应变可共同变化；尺寸差不能推出总体相稳定。该体系无以稀释磁矩为主的设计，SOC 变化不是本假说主变量。",
        "difference": "已知 In₂₋ₓGaₓSe₃ 大范围体相和 α/β 多型、铁电 In₂Se₃ 及异质结。拟限定在稀量 Ga、保持母体 β 五原子层、直接比较两写入方向的相同偏移判据，并排查局域配位转变。",
        "plan": [
          "先以纯 β 和两个低名义 Ga 比系列筛相，保持同片厚度及基底条件；采用合适外延或薄膜共沉积设备，小样测实际 Ga/In/Se 及其位置，先核 Raman、XRD 和截面 STEM。未证实 β 占位前不测完整回线。",
          "在同厚度相同电极、相同写入电场的相邻样片做 P/E 两态 STEM 双扫描，记录每层中心 Se 偏移分布；PUND 配合脉冲宽度、漏电和空白介质检查。条件可用多构型计算对比 Ga 八面体/其他配位和极性位移，不预设稳定能。"
        ],
        "controls": [
          "x=0 且相同厚度；两档低实际 Ga；α/β′/γ 或富 Ga 缺陷纤锌矿样仅作为衍射和配位参考；相同电极与脉冲，湿度热史相同。"
        ],
        "falsifiers": [
          "若 Ga 只分相为 γ 类或使 β 所占比例不可匹配，停止将其称为 β 固溶。",
          "确认占位后平均可逆 Se 偏移不变或增强、空间分布不增宽，则否定方向预测；若电学变化但结构反转未改变，优先检查屏蔽和漏电。"
        ],
        "feasibility": "需要能在母体 MOCVD 工艺内控制微量第三金属的合适设备，也可先评价薄膜共沉积；常规 Raman/XRD/成分测量可早停，皮米位移需要原子分辨 STEM 合作。",
        "risks": "Ga 有局域四配位偏好、可能出现缺陷纤锌矿相，外延窗口位移，硒缺陷与漏电变化会混淆表观极化。",
        "nextStep": "先把已知 In–Ga–Se 体相竞争相图纳入检索，再做低 Ga 相纯度和占位的小样判断。",
        "queries": [
          "beta In2Se3 Ga substituted In2-xGaxSe3 ferroelectric central Se displacement octahedral Ga",
          "(In,Ga)2Se3 β ferroelectric alloy Ga substitution In2Se3",
          "InGaSe3 indium gallium selenide ferroelectric beta patent thesis MOCVD",
          "beta In2Se3 Ga doping ferroelectric alloy thesis InGaSe3 site:edu"
        ],
        "remainingChecks": [
          "2026-11-26 已检查公开题录、预印本、近邻公开 SI、专利和大学仓储；未穷尽专利权利要求及未开放学位全文。",
          "尚未计算不同 Ga 占位、相分离、实际薄膜稳定性，未验证可控反转。"
        ],
        "priorArt": [
          {
            "title": "β-In₂Se₃ 晶圆尺度极性母文",
            "url": "https://arxiv.org/abs/2611.33405v1",
            "overlap": "提供两态 Se 位移与薄膜证据。",
            "access": "正文及文内补图"
          },
          {
            "title": "In₂₋ₓGaₓSe₃ 缺陷纤锌矿中的 Ga 位点偏好",
            "url": "https://pubmed.ncbi.nlm.nih.gov/40327003/",
            "overlap": "已有 x=0.6–1.4 体相；Ga 偏好四配位，排除将整条固溶体称为新材料。",
            "access": "题录及 RSC 公开 SI"
          },
          {
            "title": "Competing Structures in (In,Ga)Se and (In,Ga)2Se3 Semiconductors",
            "url": "https://arxiv.org/abs/1609.06774",
            "overlap": "已有结构竞争计算；待逐一排查稀量、薄膜和偏移反转。",
            "access": "公开摘要"
          },
          {
            "title": "二维 α/β 多型的实际能带研究",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11754478/",
            "overlap": "报道 β 结构及 Se 非中心位置的既有理论线索。",
            "access": "公开正文"
          },
          {
            "title": "In₂Se₃ 薄膜晶体管与铁电存储器专利",
            "url": "https://patents.google.com/patent/US20250191915A1/en",
            "overlap": "母系统工艺专利，取代组成及权利要求边界待核。",
            "access": "公开专利"
          },
          {
            "title": "Ferroelectric Properties and Exciton Localization in Two-Dimensional Semiconductors",
            "url": "https://rex.libraries.wsu.edu/esploro/outputs/doctoral/Ferroelectric-Properties-and-Exciton-Localization-in/99900651900401842",
            "overlap": "In₂Se₃ 铁电与光谱研究学位线索。",
            "access": "高校仓储索引"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将 In₂₋ₓGaₓSe₃ 整个固溶系列视为新材料",
        "reason": "已有明确体相合成与 Ga 位点偏好研究，保留不同的 β 薄膜稀取代与偏移问题。",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40327003/"
      }
    ]
  },
  {
    "date": "2026-11-25",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-25",
    "scope": "截至 2026-11-25，对母体、Mn/Co 置换、含 Mn 的层状高熵硫化物、黄铁矿竞争相、磁各向异性及专利/学位词组合进行限定查新。",
    "limitations": [
      "待查新的物理假设。尚未合成、计算或测量。多金属相稳定、位点、价态和创新性未确认，暂不作已验证课题。"
    ],
    "ideas": [
      {
        "id": "he-tmd-sulfide-mn-for-co-anisotropy",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在高熵 V–Cr–Fe–Co–Ni 硫化物中以少量 Mn 替代 Co，检验室温附近的磁各向异性",
        "material": "VₐCrᵦFe𝒸(Co₁₋ᵧMnᵧ)𝒹Ni₁₋ₐ₋ᵦ₋𝒸₋𝒹S₂₋δ。名义试验保持其余金属比例和 S/金属比。暂以局域 Mn²⁺/Co²⁺作为可检验近似，电荷补偿、硫价态与实际占位未知。",
        "evidenceLevel": "母文 2611.33115v1 图 2–4、Methods 与补充信息。母相具局域磁畴和约 320 K 宽异常；母文另做了含 Mn 的不同五金属硫化物。",
        "question": "固定硫缺位、片厚和相分数后，Mn 对低场各向异性的影响能否从硫化波动及磁杂相中分离？",
        "prediction": "若 Mn 进入原 Co 所在的层内金属子晶格，稀区低场面内/面外磁滞差及约 320 K 异常强度应系统减小，较高场的净磁化未必同向。若各向异性反增且相/δ 匹配，更可能是交换路径的非局域变化或局域应变，否定简单单离子削弱图景。",
        "basis": "物理类比是近八面体高自旋 Mn²⁺为 3d⁵，轨道贡献通常较高自旋 Co²⁺小，且同配位下 Mn²⁺的晶体化学半径更大。选择 Mn 是因母体化学已演示另一含 Mn 前驱体可硫化。其 3d 占据、Mn–S 键杂化和交换路径会变化，这一选择比换同族 Ni 或直接换全部 Se 更能检验单离子贡献；更大半径不证明可固溶。额外价态或硫空位可能主导结果。",
        "difference": "区分同一 V–Cr–Fe–Co–Ni 母体上的固定其他元素、固定硫含量的稀量 Mn 替位与已有含 Mn 的不同多元体系。测量交叉各向异性及热异常，而非只验证是否有磁性或催化活性。",
        "plan": [
          "从母体及两档低名义 y 的 LDH 开始，按母文做匹配批次的硫化对照。以 STEM-EDS、衍射及体平均化学量核验 Mn、Co、硫和杂相，必要时用 XAS、EXAFS 区分局域配位及价态。",
          "在相与厚度匹配时测同方向低场温变 M、正反扫面内/外 M(H) 和同片 NV 磁场。独立重复炉次并测空基片及前驱体。"
        ],
        "controls": [
          "不加 Mn 的母体，Mn 丰端/可获得 MnS 或 MnS₂ 仅作竞争相参考。另做成分相同但有意轻微改变硫活度的母体，测出缺位本底。"
        ],
        "falsifiers": [
          "Mn 只位于富 Mn 纳米相、表层或晶界，或替位同时使硫量不可匹配，即停止按均匀替位解释。",
          "相和实测成分匹配后若磁各向异性差无重复趋势，或在低 y 系列反向变化，则否定方向预测。"
        ],
        "feasibility": "已有水热、管式炉、TEM/EDS 和常规磁强计可筛。薄片质量归一化及微区磁场验证需要共享平台。",
        "risks": "MnS、MnS₂或金属团簇分相，氢气硫化导致 δ 与掺杂联动，薄片厚度差和基底在小信号中占优。",
        "nextStep": "仅先做小样相区和 Mn/Co–δ 的协方差检查。看见均匀变化再追加高温磁性。",
        "queries": [
          "VCrFeCoNi S2-x Mn substitution Co candidate magnetic anisotropy layered double hydroxide",
          "(CrMnFeCoNi)Sx high entropy sulfide magnetic dichalcogenide Mn–Co vacancy",
          "high entropy transition metal disulfides Mn sulfide magnetic anisotropy patent thesis",
          "VCrFeCoNiS Mn FeCoCrNiMn intercalation patent dissertation"
        ],
        "remainingChecks": [
          "2026-11-25 检索公开原文/索引、预印本与可访问专利及高校仓储。未完成学位全文、数据库别名和专利完整权利要求核查。",
          "未确认母相容纳 Mn 的窗口，未做实验或计算，不据此估计 Tc、稳定性或最优比例。"
        ],
        "priorArt": [
          {
            "title": "层状高熵二硫族化物母文",
            "url": "https://arxiv.org/abs/2611.33115v1",
            "overlap": "含 Mn 的其他五元素系列已做，暂未见该工作做固定余量的 Mn-for-Co 磁各向异性梯度。",
            "access": "正文与可见补充引用"
          },
          {
            "title": "高压合成黄铁矿型高熵二硫化物",
            "url": "https://opus.lib.uts.edu.au/rest/bitstreams/e55db3c7-eb52-42a9-ac48-fd5f109dec19/retrieve",
            "overlap": "含 Mn 多金属二硫化物属竞争结构线索，晶体结构与本假设不同。",
            "access": "大学仓储公开论文"
          },
          {
            "title": "FeCoCrNiMn 层间插层高熵磁性晶格",
            "url": "https://www.sciencedirect.com/science/article/abs/pii/S135964542100817X",
            "overlap": "含 Mn 的层状相关材料已有，主要为插层晶格。",
            "access": "出版社摘要"
          },
          {
            "title": "Cr–Fe–Mn–Ni–V 高熵合金专利",
            "url": "https://patents.google.com/patent/US10988834B2/en",
            "overlap": "金属合金线索，专利族完整比对待做。",
            "access": "可访问专利网页"
          },
          {
            "title": "高熵合金理论近邻学位仓储线索",
            "url": "https://www.diva-portal.org/smash/get/diva2%3A1211898/FULLTEXT01.pdf",
            "overlap": "合金磁化学近邻，非含硫晶体；全文未结构化排查。",
            "access": "高校仓储索引"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将含 Mn 的层状多元硫化物泛称为新材料",
        "reason": "母文及多元插层近邻已有，保留固定组分的稀量取代与磁各向异性问题。",
        "url": "https://arxiv.org/abs/2611.33115v1"
      }
    ]
  },
  {
    "date": "2026-11-24",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-24",
    "scope": "母体和候选化学式、Zr/Hf 端元、占位、氧扩散及缺陷退火，查阅公开论文题录、专利和高校仓储。",
    "limitations": [
      "待查新的物理假设。候选的新颖性、单相稳定窗口、可合成性和预计的速率变化均未确认。未进行合成、计算或测量，暂不按已确认创新点立项。"
    ],
    "ideas": [
      {
        "id": "langasite-ti-zr-oxygen-healing",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "用少量 Zr 取代 La₃TiGa₅O₁₄ 中的 Ti，检验哪种占位控制氧空位修复",
        "material": "La₃(Ti₁₋ₓZrₓ)Ga₅O₁₄，低 x。名义 Zr⁴⁺ 取代 Ti⁴⁺。优先占据 B 八面体是待检验推断，C 四面体实际占比未知。",
        "evidenceLevel": "母文公开在刊稿 Methods、图 2–6 及 SI。P321 的 Ti/Ga 有混合占位，氧退火后 Ti³⁺/缺陷相关 EPR 信号降至检测限以下。",
        "question": "在起始缺陷量、片厚、氧分压和热史匹配后，Zr 实际进入 B 位是否改变氧入体与缺陷修复速率？",
        "prediction": "母结构保持且 Zr 进入 B 位时，现阶段预测低 x 的相同退火时点，归一化残余缺陷比例更高，¹⁸O 示踪深度更浅。若端点 EPR 变小但氧示踪不变，优先解释为初始缺陷或 EPR 电荷态变化。若真实氧交换反而加快，否定 Ti 位点稀释主导的假设，进一步比较局部应变及迁移通道。",
        "basis": "Ti⁴⁺/Zr⁴⁺ 同族、名义等价且为 d⁰，无先验载流子掺杂。相同六配位下 Zr⁴⁺更大，Zr 的 4d 成键与 Ti 的 3d 成键不同，预计共同影响 B 位局部几何和可逆 Ti³⁺/Ti⁴⁺中心。相较 Hf，Zr 有已报道的同框架端元可作占位和光学对照。没有证据预设磁交换、SOC 或整体铁电变化。",
        "difference": "Zr 端元和其位点偏好早已报道。这里考察 Ti 丰富端低替换率下的等初始缺陷 ¹⁸O 动力学及 EPR/XANES 同步，分离初始缺陷、电子态转换和氧迁移。",
        "plan": [
          "用母体和两个低名义 x 筛选粉体相区，WDS/ICP、PXRD 和截面映射确认实测成分、次相和轴向偏析。仅对通过样再做同厚抛光片。",
          "记录共同预处理后的起始吸收与 EPR，做固定氧分压短时序及惰性热史，统一检测限与质量归一化，用 ¹⁸O-SIMS 检查入体深度，条件许可用 Ti K 边和 Zr 局部配位分辨占位及价态。"
        ],
        "controls": [
          "未替换母体、两档低 x、氧和惰性热史、同根相邻切片。已知 La₃ZrGa₅O₁₄ 仅作相结构和光学参照，不用无 Ti 端元校准 Ti³⁺ EPR。"
        ],
        "falsifiers": [
          "若出现难以消除的锆富集、明显两相或端部偏析，暂停晶棒放大，不能按固溶解释。",
          "确认实际占位和匹配起点后，若跨重复样的示踪和归一化缺陷速率无系统趋势，或趋势相反，否定原方向预测。"
        ],
        "feasibility": "先用常规粉体炉、XRD、WDS 与 EPR。定量扩散要求 ¹⁸O 气氛与 SIMS 合作，位点分辨视 XAS 或衍射条件，当前不需要直接上提拉大炉。",
        "risks": "有限互溶、熔体分配、氧交换仅限表层、Ti³⁺ EPR 自然稀释及退火引起 Ga 损失，会混淆扩散。只有实际氧进入证据才解释为修复动力学。",
        "nextStep": "先按母文条件做母体和低 x 粉末相区及 Zr 内部检测限。仅在组成可区分且同构时推进动力学对照。",
        "queries": [
          "La3TiGa5O14 La3ZrGa5O14 (Ti,Zr) solid solution oxygen vacancy annealing langasite",
          "La3(Ti1-xZrx)Ga5O14 Zr substitution Ti oxygen diffusion",
          "langasite La3ZrGa5O14 oxygen vacancy patent Hf crystal",
          "langasite oxygen diffusion Ti Zr dissertation interstitial"
        ],
        "remainingChecks": [
          "2026-11-24 核对下列公开记录。未穷尽数据库中的别名、未数字化学位论文和完整专利族权利要求。",
          "合成、热力学或声子计算、扩散与光学测量尚未进行；先验母相稳定和锆位点，暂不确认新颖性。"
        ],
        "priorArt": [
          {
            "title": "La₃TiGa₅O₁₄ 缺陷修复母文",
            "url": "https://doi.org/10.1038/s41467-026-79746-5",
            "overlap": "母体氧化修复和 Ti/Ga 占位，不提供本案 Ti 丰端 Zr 最小替换的同位素动力学比较。",
            "access": "公开正文和 SI"
          },
          {
            "title": "La₃ZrGa₅O₁₄ 单晶端元",
            "url": "https://doi.org/10.1016/S0925-8388(99)00194-2",
            "overlap": "Zr 已有可生长端元，不构成新端元。",
            "access": "公开题录"
          },
          {
            "title": "Langasite 型晶体的位点偏好",
            "url": "https://doi.org/10.1080/00150190390239396",
            "overlap": "为不同占位提供近邻，但本次可见题录无法给出混合系列的氧交换。",
            "access": "公开作者机构题录"
          },
          {
            "title": "JP2000007499A Langasite 晶体相关专利",
            "url": "https://patents.google.com/patent/JP2000007499A/en",
            "overlap": "涉及 Si 调色，保留为相关缺陷处理专利线索。",
            "access": "可见专利页面"
          },
          {
            "title": "US6303048B1 Langasite 晶体生长",
            "url": "https://patents.google.com/patent/US6303048B1/en",
            "overlap": "工艺近邻，完整权利要求待逐项排查。",
            "access": "可见专利页面"
          },
          {
            "title": "MIT 仓储学位线索",
            "url": "https://dspace.mit.edu/entities/publication/7727ddf1-339a-4172-b5de-421c28e03075",
            "overlap": "Langasite 异价掺杂和氧相关缺陷线索，需查全文中是否涉及 Ti/Zr。",
            "access": "公开仓储题录"
          },
          {
            "title": "Liverpool 仓储中含 Ge langasite 的氧间隙研究",
            "url": "https://livrepository.liverpool.ac.uk/2051722/",
            "overlap": "含 Ge 化学体系中氧迁移，属于机制近邻。",
            "access": "公开仓储信息"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "将 La₃ZrGa₅O₁₄ 作为新端元",
        "reason": "已有单晶制备与结构研究。",
        "url": "https://doi.org/10.1016/S0925-8388(99)00194-2"
      }
    ]
  },
  {
    "date": "2026-11-23",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-23",
    "scope": "按母体、候选组成或同位素、靶向性质查询；附公开近邻与后续边界。",
    "limitations": [
      "待查新的物理假设，未取得候选材料或性质实证，暂不作为已确认创新点立项。"
    ],
    "ideas": [
      {
        "id": "crsb-bi-controlled-separation",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在 NiAs 型 CrSb 中验证痕量 Bi 的真实占位，再判断输运散射是否由 Bi 引起",
        "material": "Cr(Sb₁₋ₓBiₓ) 的低 x 假设；Bi 置换 Sb 是待验理想设定，实际可能只在助熔残渣或边界",
        "evidenceLevel": "CrSb 母文 §II–III、图 2、4–6；Bi 助熔晶体低 RRR 与弱磁阻，作者指出 FIB 及实际化学量可能干扰。",
        "question": "当晶体几何、Cr 偏离、热史和 FIB 一致时，产物中可定量的 Bi 与残余散射是否仍关联？",
        "prediction": "若 Bi 进入 Sb 位且保持 NiAs 平均结构，本假说预期低 x 下残余电阻升高、固定几何低场轨道磁阻变弱，首先检查同晶两轴。霍尔符号不预设反转；若磁阻已被散射解释却规范化霍尔仍系统变，再检验多带结构影响。",
        "basis": "Sb/Bi 同族名义等价，不能给金属化合物凭空赋固定离子价；Bi 较重更易引入 SOC 和额外局域应变及替位无序，不能在只测电阻时区分。优先选 Bi 是母文实际对照，As 已有丰富固溶/磁变数据，Cr 偏量已有反位/间隙研究。低 x 先假设 Cr 磁子晶格未稀释，再由磁矩检查。",
        "difference": "Bi 作助熔剂是母文既有工作；本案只新设条件：同一无 Bi 母路线的代入系列与 Bi 助熔的零实测 Bi 样分开，明确区分残渣/夹杂和晶格替位。",
        "plan": [
          "做相同助熔热史的 x=0、两个低名义 x；用校准 WDS/ICP 与截面映射先给成分、Cr/Sb 比及元素分布。",
          "先验母结构、峰宽和局部 Bi；再同方向做非 FIB 四探针与正负场反对称霍尔，对比同晶加工前后。"
        ],
        "controls": [
          "无 Bi 母体、Bi 助熔而未检出 Bi 的样、可获得的富 Bi 竞争相，仅用作相鉴别；统一轴向、电流、温度和厚度。"
        ],
        "falsifiers": [
          "Bi 只沿夹杂或结晶表层则停止按均匀固溶解释。",
          "实际 Bi 占位且跨炉 RRR/MR 无趋势，或趋势被 Cr 偏量、方向和 FIB 完全解释，则否定。"
        ],
        "feasibility": "现有助熔炉与小型四探针可筛；WDS 标准或能提供位点敏感吸收谱的合作必需。",
        "risks": "痕量低于检出线、熔体残留、有限互溶度，Bi 化学压力与 SOC 无法仅由运输拆开。",
        "nextStep": "优先 WDS 做晶体内部检测限；未确认占位前不开展完整组成和拓扑测量。",
        "queries": [
          "CrSb1-xBix bismuth CrSb substituted NiAs solid solution spin Hall",
          "CrSb1-xAsx mixed crystals magnetic pressure",
          "site:patents.google.com CrSb Bi altermagnet patent",
          "Magnetotransport in altermagnetic CrSb thesis"
        ],
        "remainingChecks": [
          "检索日期 2026-11-23。已核以下公开论文、预印本及可见专利或学位线索；完整专利族及权利要求、学位全文与别名数据库尚未穷尽。",
          "尚未完成候选的合成、计算或测量，不能确认稳定性、可合成性或新颖性。"
        ],
        "priorArt": [
          {
            "title": "CrSb 生长与方向输运",
            "url": "https://arxiv.org/abs/2611.27072",
            "overlap": "已含 Bi 助熔，不含独立实测 Bi 固溶与隔离工艺因素的判据。",
            "access": "已读正文与图"
          },
          {
            "title": "Effect of off-stoichiometry on CrSb",
            "url": "https://doi.org/10.1103/428b-p4d5",
            "overlap": "Cr 富集可进间隙位并改变输运，必须控制。",
            "access": "APS 摘要"
          },
          {
            "title": "Exchange striction in CrSb₁₋ₓAsₓ",
            "url": "https://doi.org/10.1016/0378-4363(77)90367-9",
            "overlap": "As 取代及磁响应早已有直接研究。",
            "access": "公开索引摘要"
          },
          {
            "title": "Magnetotransport in altermagnetic CrSb",
            "url": "https://epub.uni-regensburg.de/80260/",
            "overlap": "大学论文目录，含体/外延定向输运；全文尚待排同配方。",
            "access": "学位仓储摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "简单提出 CrSb 中 As 替 Sb",
        "reason": "已有直接结构、磁性和压力对照。",
        "url": "https://doi.org/10.1016/0378-4363(77)90367-9"
      }
    ]
  },
  {
    "date": "2026-11-22",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-23",
    "scope": "按母体、候选组成或同位素、靶向性质查询；附公开近邻与后续边界。",
    "limitations": [
      "待查新的物理假设，未取得候选材料或性质实证，暂不作为已确认创新点立项。"
    ],
    "ideas": [
      {
        "id": "lawmnon-biaxial-test",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "W 位少量 Mo 取代 LaWN₃：用相界移动检验 B–N 杂化而非简单化学压缩",
        "material": "La(W₁₋ₓMoₓ)N₃，低 x；假设 Mo⁶⁺替 W⁶⁺；真实 N/O 计量与占位待核",
        "evidenceLevel": "读 LaWN₃ 母体计算稿图 1–3、S1–S2；相竞争是计算，既有 LaWN₃ 结构与压电实验仅作邻近约束。",
        "question": "是否能在更小的现场压应变达到两相近简并，同时仍保留绝缘且可测的极化响应？",
        "prediction": "先检验方向性假说：在相组成、氧/氮与外延边界相同条件，Mo 4d 与 W 5d 对 N 2p 的杂化差使 T 型相的能量相对变化；第一轮预设检验低 x 是否将竞争点移向较小压应变，不同时预设压电峰值。相反趋势表明电子效应或局部配位与类比相反，应否定该方向趋势。",
        "basis": "两者同族且名义 d⁰ 等价，不需先假定电荷补偿。不能用孤立离子半径决定移向，关键是相同应变下不同相的 B–N 位移和柔软度；Mo/W 的 4d/5d 区别同时带来 SOC 与共价变化，氮缺陷、氧占位或金属价态变化会改变电子填充和漏电。",
        "difference": "纯端元与高压/成分研究已存在；只把在相同实际氧氮与应变条件下的 W-rich 小 x 相竞争列为新问题。",
        "plan": [
          "先用同外延约束复现母相计算；建立少量不同 Mo 排列，以两相能差和局域位移检查方向，再筛竞争氮化物。",
          "仅计算和母相通过后做反应溅射小梯度，在同基底标定实际 x；RSM、XRD 及独立氮氧定量，先测漏电再测压电响应。"
        ],
        "controls": [
          "x=0、两个实测低 x、可确认的端元作为参考；成分、厚度、应变以及相同电极控制；含氧薄膜作为单独反例。"
        ],
        "falsifiers": [
          "相分离、明显氮氧漂移或导电失稳则停做极化；应变位置无系统移动或向相反方向移动时，否定方向预测。"
        ],
        "feasibility": "DFT 小超胞可先做；完整实验要求可控氮等离子外延、氧氮分析与本征电学平台。",
        "risks": "MoNₓ/WNₓ、氧氮化物、应变松弛，理想值接近数值误差。",
        "nextStep": "先核二端元报道的结构边界，再计算 W-rich 两相相对顺序。",
        "queries": [
          "LaWN3 LaMoN3 Mo W solid solution strain polar",
          "La(W,Mo)N3 nitride patent thesis",
          "lanthanum tungsten molybdenum nitride substitution"
        ],
        "remainingChecks": [
          "检索日期 2026-11-23。已核以下公开论文、预印本及可见专利或学位线索；完整专利族及权利要求、学位全文与别名数据库尚未穷尽。",
          "尚未完成候选的合成、计算或测量，不能确认稳定性、可合成性或新颖性。"
        ],
        "priorArt": [
          {
            "title": "Lattice dynamics and ferroelectric properties of LaWN₃",
            "url": "https://arxiv.org/abs/2305.00113",
            "overlap": "W-5d/N-2p 混成和母体设计依据。",
            "access": "作者题录及摘要"
          },
          {
            "title": "Harnessing Linear and Nonlinear Optical Responses in Ferroelectric LaMoN₃",
            "url": "https://doi.org/10.1021/acs.chemmater.6c00120",
            "overlap": "LaMoN₃ 端元及压力计算，不证明本低浓度混合膜。",
            "access": "出版社摘要"
          },
          {
            "title": "Polar Nitride Perovskite LaWN₃−δ with Orthorhombic Structure",
            "url": "https://doi.org/10.1002/advs.202205479",
            "overlap": "实样氧、氮计量和相结构是不可省略的控制项。",
            "access": "公开正文"
          },
          {
            "title": "EP4698702A1 含氮材料合成",
            "url": "https://patents.google.com/patent/EP4698702A1/en",
            "overlap": "工艺近邻；尚未核到直接覆盖指定混合膜与应变目标。",
            "access": "专利号与说明书线索"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "以纯 LaMoN₃ 作为新端元",
        "reason": "文献已讨论该端元。",
        "url": "https://doi.org/10.1021/acs.chemmater.6c00120"
      }
    ]
  },
  {
    "date": "2026-11-21",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-23",
    "scope": "按母体、候选组成或同位素、靶向性质查询；附公开近邻与后续边界。",
    "limitations": [
      "待查新的物理假设，未取得候选材料或性质实证，暂不作为已确认创新点立项。"
    ],
    "ideas": [
      {
        "id": "hbn-isotope-differential-correlations",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在氧退火 C:hBN 中做碳同位素差分，检验 D–发光相关的缺陷归属",
        "material": "相近总碳含量的 ¹²C:hBN 与 ¹³C:hBN（固定 B/N 宿主同位素；碳位点待核）",
        "evidenceLevel": "ACS Nano 母论文的 arXiv 公开稿图 2–4：退火后发射密度、同片 D–零声子线相关，及对比度的弱相关。",
        "question": "该相关是否由带碳核耦合的发光自旋通道本身承担，还是有另一类具相同光学趋势的缺陷混入？",
        "prediction": "保留室温发光与 D–零声子线关系的总体趋势，但若主通道确含靠近电子自旋密度的碳，¹³C 组应有更多可分辨碳超精细分量；在同片分别按 D/能量分组后比较碳信号、对比度和电荷态动力学。若同一假说仅能解释发光而不能解释同位素统计，需保留不同化学缺陷。",
        "basis": "同位素改变核自旋 0→1/2 与少量质量，不改变名义价电子或引入新的 3d/4d/5d 自旋轨道通道；B/N 同位素、应变、碳聚集和边界氧是重要对照。碳占 B/N 位和电荷补偿未知；退火诱发的相分离或多缺陷类可能遮蔽目标，不以单峰推定组成。",
        "difference": "碳核自旋的识别与控制已经报道。本案仅比较同工艺氧退火中 D–发光统计分组对同位素响应的差异；不是首次 ¹³C 超精细或宿主同位素工程。",
        "plan": [
          "既有同位素母材优先，保持总碳和层厚相近，按同一批次工艺配对。",
          "先用同位素敏感 SIMS 验证碳分布与 B/N 组成，用 Raman/AFM 排厚度/应变，末端跑同条件零声子线、ODMR 与核共振控制。"
        ],
        "controls": [
          "匹配的 ¹²C/¹³C 富集端点、天然碳、未退火、未掺碳样；同光谱/微波几何与盲法筛选。"
        ],
        "falsifiers": [
          "富集只停留表面残胶、不同批厚度或碳分布不匹配时停止归因。",
          "核分辨能力充分且富集确认后，无分组差即不支持由碳超精细指认该群体；不能排除远端弱耦合。"
        ],
        "feasibility": "同位素母材与 SIMS 需合作；已有共焦、波导及可调磁场才能做分组光谱。",
        "risks": "光谱重叠、¹³C 分布、不同氧等离子处理历史和样本检出偏差。",
        "nextStep": "先在少量光学可定位样本上确定核超精细分辨率。",
        "queries": [
          "hBN 13C carbon isotope defect oxygen annealing ODMR optical ZFS population",
          "site:patents.google.com hBN isotope defect carbon-13 ODMR",
          "DTU thesis spin defects hBN spectroscopy"
        ],
        "remainingChecks": [
          "检索日期 2026-11-23。已核以下公开论文、预印本及可见专利或学位线索；完整专利族及权利要求、学位全文与别名数据库尚未穷尽。",
          "尚未完成候选的合成、计算或测量，不能确认稳定性、可合成性或新颖性。"
        ],
        "priorArt": [
          {
            "title": "Single nuclear spin detection and control in a van der Waals material",
            "url": "https://www.nature.com/articles/s41586-025-09258-7",
            "overlap": "¹³C 核操控已做；不再提其作为新结果。",
            "access": "公开主文"
          },
          {
            "title": "Isotope engineering for spin defects in van der Waals materials",
            "url": "https://www.nature.com/articles/s41467-023-44494-3",
            "overlap": "B/N 宿主工程和硼空位超精细已测，和掺碳氧退火群体差分不同。",
            "access": "公开主文"
          },
          {
            "title": "WO2025085123A2；hBN 氮-15 富集",
            "url": "https://patents.google.com/patent/WO2025085123A2/en",
            "overlap": "宿主同位素组成与工艺可能有关；无自由实施结论。",
            "access": "说明书公开页"
          },
          {
            "title": "DTU 学位论文：hBN 量子发射体章节",
            "url": "https://backend.orbit.dtu.dk/ws/portalfiles/portal/195823685/Mads_Kj_r_Boll.pdf",
            "overlap": "有单点光谱/自旋背景，尚未全文比对具体差分实验。",
            "access": "高校目录线索"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "仅展示碳相关 hBN 的 ¹³C 核自旋",
        "reason": "已有直接证据。",
        "url": "https://www.nature.com/articles/s41586-025-09258-7"
      }
    ]
  },
  {
    "date": "2026-11-20",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-20",
    "scope": "围绕本期 Yb₂MoO₆ 单晶，核查稀土钼酸盐同构近邻、Lu 端元及稀释晶场/交换的论文、预印本与学位目录。",
    "limitations": [
      "未合成、未计算、未测量；未确认稳定性、互溶度或新颖性。",
      "专利库请求超时，学位目录仅核 OpenAlex 词检索，不代表其他数据库无记录。"
    ],
    "ideas": [
      {
        "id": "yb-lu-molybdate-exchange-dilution",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "用 Lu 稀释 Yb₂MoO₆：负 Weiss 温度究竟来自反铁磁交换，还是单离子晶场？",
        "material": "(Yb₁₋ₓLuₓ)₂MoO₆；假设 Lu³⁺占 Yb³⁺ 位，三个不等价位点的实际占位待核。",
        "evidenceLevel": "母体实际读了图 1–6、表 1–3、Methods 与 S1–S3；C2/c 单晶精修、三类 Yb 位点及磁化率温区拟合已读。候选为定性物理假设。",
        "question": "在平均晶格和局部配位近似不变时，逐步减少 Yb–Yb 交换键，能否使每个剩余 Yb 的低温磁响应接近孤立离子极限？",
        "prediction": "若母体的低温负 Weiss 偏移主要来自 Yb–Yb 交换，按实测 Yb 分数归一后，在确有线性区的低温窗口，随 Lu 增加交换贡献的绝对值应变小、低温短程关联特征减弱；若没有线性窗则改用同温同场点的直接响应，不硬拟合 Weiss 温度；高温单离子有效矩和晶场激发若仍近似保持，则是区分交换与晶场的正交判据。若负曲率和各向异性基本不变，则优先检验晶场占据；若同时发生明显谱位移，不能用单纯磁稀释判定机制。",
        "basis": "Lu³⁺闭壳层 4f¹⁴，区别于 Yb³⁺的 4f¹³；等价替换不要求名义电荷补偿，同配位下二者尺寸相近，预期化学压力小于改用 Y³⁺，但配位可能不同、Mo 价态与 O 空位可能变化。假设优先保留 Yb–O–Mo 网络，而改变 Yb–Yb 磁键概率。文献事实是母体有不同稀土位点和温区依赖磁拟合，尚未区分所有交换路径。",
        "difference": "近邻已有若干纯稀土 R₂MoO₆ 的结构和 Lu₂MoO₆:Eu 光催化线索；待核的是 Lu/Yb 实际组成、位点和低温各向异性组成系列，不能把 Lu 端元当成新化合物。",
        "plan": [
          "同母体路线先小批验证母相，设两个名义低 x 成分及 x=0；用 WDS/ICP 给真实取代量，不把投料作为占位。",
          "用 XRD/单晶精修和微区元素图排查 Yb/Lu 分相，核对三个稀土位点能否分辨；用定向 χ、M(H) 与比热交叉。",
          "以相同温场窗口与拟合方式给出每个 Yb 的信号，若可取得同构端元，用其作背景，并比较至少两炉。"
        ],
        "controls": [
          "同批母体；同构 Lu 端元若可独立确认；至少两个实测低 x；冷却史、定轴和电子温度一致。",
          "有条件应用母体的小压力结构变化作为非稀释比较；否定把化学压力自动等同为静水压。"
        ],
        "falsifiers": [
          "分相、位点高度选择或母相改变时，停止使用均匀随机稀释模型。",
          "各向异性、低温磁偏移不随真实组成改变，或完全伴随晶场级间距变化，否定简单的交换稀释解释。"
        ],
        "feasibility": "已有高温空气炉、Laue、XRD/EDS 可先筛查；WDS 与低温磁热/晶场谱需要仪器共享。先确认固溶再争取低温机时。",
        "risks": "富 Mo 路线的副相与 Mo 氧化物挥发会影响真实成分；晶体脆且位点选择可能模拟磁性稀释，Cu Kα 粉末谱不能单独定量全部问题。",
        "nextStep": "先用 0 和两个低 x 的重复投料验相、验真实组成，然后判定是否进行定向低温磁性及热容。",
        "queries": [
          "Yb2MoO6 Lu2MoO6 solid solution molybdate diamagnetic dilution magnetic susceptibility",
          "(Yb,Lu)2MoO6 rare earth molybdate Yb Lu substitution",
          "Yb2MoO6 ytterbium molybdate（OpenAlex dissertations）",
          "Lu2MoO6 molybdate Yb (Google Patents；请求超时)"
        ],
        "remainingChecks": [
          "补查高校学位全文、化学式变体、含 Lu/Yb 的完整专利族及权利要求。",
          "先核 Lu 端元与 Yb 母体是否同构并核氧计量；查新不充分不建议承诺立项。"
        ],
        "priorArt": [
          {
            "title": "Growth, Structure and Properties of Yb₂MoO₆ Single Crystals",
            "url": "https://arxiv.org/abs/2611.25225",
            "overlap": "母体单晶和磁性研究；候选问题由三种 Yb 位点和磁性拟合边界导出。",
            "access": "已读正文及补充图表"
          },
          {
            "title": "R₂MoO₆ rare-earth molybdates",
            "url": "https://doi.org/10.1016/j.jssc.2004.03.046",
            "overlap": "Dy、Ho、Er、Tm、Yb、Y 相关纯相结构；不验证 Lu/Yb 固溶。",
            "access": "正式题录与摘要线索"
          },
          {
            "title": "Lu₂MoO₆:Eu/G-C₃N₄ photocatalyst preprint",
            "url": "https://doi.org/10.2139/ssrn.4893028",
            "overlap": "Lu 端元化学组成的发光/光催化线索，非 Yb 稀释磁性；结构同构待核。",
            "access": "Crossref 题录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把 Lu₂MoO₆ 纯端元直接列为新材料",
        "reason": "公开预印本已有端元组成线索；应转向同构确认与 Lu/Yb 磁稀释。",
        "url": "https://doi.org/10.2139/ssrn.4893028"
      }
    ]
  },
  {
    "date": "2026-11-19",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-19",
    "scope": "围绕本期已读 NbOCl₂ 的结构/光学证据检索 Cl/Br 混卤、AFE/FE 转换、专利与学位论文。",
    "limitations": [
      "定性物理假设，未合成、未计算、未测量，未确认稳定性和可合成性。",
      "公开限定查新未穷尽中文和未索引的混卤系列。"
    ],
    "ideas": [
      {
        "id": "nboclbr-strain-polar-competition",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 3,
        "title": "在 NbOCl₂ 中稀量替 Cl 为 Br，检验化学压力对极性相竞争和机械转换阈值的影响",
        "material": "NbO(Cl₁₋ₓBrₓ)₂，低 Br 区；期望卤位等价取代，实际位点偏好与互溶未知",
        "evidenceLevel": "已读 arXiv:2611.24092v1 的图 1–5、Experimental。邻近纯 NbOBr₂、纯 NbOCl₂ 已有理论和实测；候选未合成、未计算、未测量。",
        "question": "在相同厚度、同一可控拉伸结构和接触条件下，少量 Br 能否改变零应变 FE/AFE 共存比例，并系统改变对称性转换所需的机械应变？",
        "prediction": "若 Br 均匀进入原 Cl 位且仍保持同一层状配位，Nb–卤键和层间极化率会变，卤素 p 轨道及 Peierls 链耦合也随之变化，可能使极性竞争更偏向 FE，表现为同应变下 SHG 活性区域比例增加、转换应变下降。若仅 Raman 和带边变化而 FE 比例/转换阈值不变，则否定这一极性选择趋势。趋势方向为本站假说，无能量差或临界数值预测。",
        "basis": "文献事实是 NbOCl₂ 的暗/亮域与 Raman 指纹对应，机械弯曲可增强 SHG，已有 NbOBr₂ 的铁电实验。物理类比是 Br⁻/Cl⁻ 等价、Br 更易极化、对应相同配位的尺寸更大，可改变键角和层间作用。Nb 在名义式中为 +4、d¹，卤位等价替换不要求载流子补偿；卤空位、Nb 价态及竞争氧卤相需核验。选择相邻卤素降低相对 I 的尺寸跃迁风险，同时避免 Ta/Nb 改变 4d/5d 自旋轨道和成核机制。原子尺寸本身不保证固溶或降低相变阈值。",
        "difference": "纯 Br 端元的铁电和纯 Cl 的应变转换都已存在。本案差别是低 Br、同相同厚度、成分实测配对的机械阈值系列，并用无金属凸起/可控拉伸排除近场增强。母论文的 Ag 线增强不重复包装为新方向。",
        "plan": [
          "先独立确认两端元与两个低 Br 投料点的长晶相；原 Nb₂O₅/Nb/NbCl₅ 路径不能简单把投料比例等同晶体 Br 含量，先小规模标定实际分配。",
          "WDS 或校准 EDS 多点、XPS 价态与 XRD 共同检验相纯和局域成分；以截面或单晶结构确认卤位。",
          "同厚度和取向下用非金属机械基台定量逐级拉伸，AFM 几何/偏振 Raman 与 SHG 联测；记录同位置亮域比例及恢复路径，再考虑电场扫描。"
        ],
        "controls": [
          "同批纯 Cl、可获得同构的 Br 端元、至少两个实测低 x 晶体；相同厚度与晶轴、同形变和相同激光吸收热负载。",
          "若测电场，交换源漏和接触材料，保留空白与扫速、等待对照。"
        ],
        "falsifiers": [
          "出现相分离、卤素只在表面或不同结构相时，停止以均匀化学压力解释。",
          "经结构和成分验证后若不见预期的共存比例或阈值趋势，否定此方向的简单机制。",
          "若效应只在金属线附近或仅有单极迟滞，优先查近场、接触与离子迁移。"
        ],
        "feasibility": "已有受控密封 CVT 与耐卤条件时先长少量晶体，台式 Raman/AFM 筛查；SHG 和原子位移可合作。没有合适封管设施时先做现有端元的结构比较。",
        "risks": "卤素不同挥发性、偏析、氧亏损、混合位点无序钉扎畴壁。更大软化可能使相变展宽，导致简单阈值无定义。",
        "nextStep": "先确认同构端元和实际 Br 分配，再设计统一的应变协议。",
        "queries": [
          "NbOCl2 Br solid solution",
          "NbOCl NbOBr alloy mixed halide antiferroelectric",
          "NbOCl2 thesis antiferroelectric bromine",
          "site:patents.google.com NbOCl2 bromine chlorine solid solution"
        ],
        "remainingChecks": [
          "待核混卤的其它化学式和命名、Br 位点选择、未索引论文与专利族权利要求；尚不确认新颖性。"
        ],
        "priorArt": [
          {
            "title": "Strain-tunable competing polar orders in NbOCl₂",
            "url": "https://doi.org/10.1103/tzk8-nqby",
            "overlap": "PRL 已于 2026-10-20 接受极性共存和可逆拉伸转换，纯 Cl 直接拉伸已有。",
            "access": "APS 已接受公开摘要"
          },
          {
            "title": "Niobium oxide dihalides NbOX₂: a new family ... ferroelectricity and antiferroelectricity",
            "url": "https://doi.org/10.1039/C9NH00208A",
            "overlap": "Cl/Br/I 端元及极性竞争的理论设计已有。",
            "access": "MIT 机构公开摘要及合法稿线索"
          },
          {
            "title": "Peierls Distortion Induced Giant Linear Dichroism, Second-Harmonic Generation, and In-Plane Ferroelectricity in NbOBr₂",
            "url": "https://pubmed.ncbi.nlm.nih.gov/39523746/",
            "overlap": "纯 Br 端元有实验，不能称其为新材料预测。",
            "access": "作者题录与摘要"
          },
          {
            "title": "Exploring Optoelectronic Properties of Twisted and Intercalated Niobium Oxide Dihalides",
            "url": "https://dspace.mit.edu/entities/publication/3a396ff0-f07d-460c-a742-533adb7a0f6b",
            "overlap": "2024 学位论文讨论扭转、插层和光学，未在已阅摘要确认混卤机械阈值系列。",
            "access": "高校目录与摘要"
          },
          {
            "title": "Electro-optic modulator",
            "url": "https://patents.google.com/patent/WO2026079972A1/en",
            "overlap": "AOX₂ FE/AFE 电光调制范围广，待核混卤是否落入实际权利要求。",
            "access": "公开说明书相关段落"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "纯 NbOCl₂ 通过拉伸得到 FE/AFE 转换",
        "reason": "已在近邻 PRL 接受稿和母体实验中出现。",
        "url": "https://doi.org/10.1103/tzk8-nqby"
      },
      {
        "title": "把 Cs₂PbI₂Cl₂ 晶体本身当作新组分预测",
        "reason": "本期 ACS Nano 已制备，相关原理和来源专利亦存在。",
        "url": "https://doi.org/10.1021/acsnano.6c03302"
      }
    ]
  },
  {
    "date": "2026-11-18",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-18",
    "scope": "实际检索论文、arXiv、公开专利和高校论文库。沿 EuBCO 钉扎相和钒酸盐 A 位两个方向，区分已有材料与待检验的结构设计。",
    "limitations": [
      "两项是定性待查新的物理假设，候选未合成、未计算、未测量。",
      "已查公开索引和可取近邻资料，未穷尽跨语言学位论文与专利族权利要求。"
    ],
    "ideas": [
      {
        "id": "eubco-pinning-depth-modulated-oxygen",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在同组成 EuBCO 中沿厚度调制富 Eu 析出相的密度",
        "material": "EuBa₂Cu₃O₇–δ + 3.5 mol% BaHfO₃，设计由低幅氧压调制形成的富 Eu 缺陷层序，目标化学式保持不变",
        "evidenceLevel": "已读母体论文图 6–7、Methods、表 1–3 与补充 CSV。新的深度结构尚未制得。",
        "question": "用同一靶以重复氧压停留段控制 Eu 析出位置，能否在不损失贯通超流的前提下降低 Jc 的角度谷值深度？",
        "prediction": "若实测富 Eu 颗粒可集中到若干浅层但不连成连续绝缘层，且退火后主相氧状态接近，则颗粒层调制应改变 50 K 的角度 Jc 轮廓。以同厚度、同平均纳米夹杂率的均匀样作参照，预期倾斜场或近 ab 的相对 Jc 改善，H∥c 的峰位可能更弱。若柱状缺陷主导，可能呈相反角度行为。",
        "basis": "母稿显微图观察到约 10 与 100 nm 两类富 Eu 组织，推测喷羽散射及表面扩散受氧压影响；证据未把氧压与距离、能量分开。选择原位调制氧压可保留 RE³⁺、CuO₂ 层的名义价电子计数和原靶 Hf 背景，避免同时把另一稀土的半径、氧配位、自旋轨道和价态带入。低幅扰动先检验成核和粗化，δ 与 Hf 共富集仍需实测。",
        "difference": "已有静态 Eu₂O₃ 掺杂、混稀土 PLD 多层和氧退火。本项比较的是单靶、近似相同氧暴露量和固定后退火条件下，生长阶段氧压排序改变时空间相关长度与 Jc(θ) 的对应。",
        "plan": [
          "先用同一基片、相同靶距、激光能量和温度做压力记录的恒压对照；用设备实际响应可分辨的停留段做同平均压力的调制。每支做同一后退火。",
          "截面 STEM/EDS 或 EELS 按深度盲法计数 Eu/Hf 富集相与空洞，XRD/RSM 检查织构应变，在相同面积和厚度下配对测 VSM 与输运角度 Jc。"
        ],
        "controls": [
          "同平均压力恒压、两端分别恒压、同历程仅一次氧压转换、缓冲基带空白；同温同场统一比较。"
        ],
        "falsifiers": [
          "若实际压力无可分辨的阶段或析出相深度无调制，停止机制归因。",
          "若角度变化由全膜氧含量或连通性明显下降解释，否定当前设计条件。",
          "若已得到一致层序而角度 Jc 不变，否定层序改善这一预测。"
        ],
        "feasibility": "有可编程氧分压与高温 PLD 时可先用两段工艺测试，依靠本机传感器确认动态；常规 PPMS 检查磁滞，截面和角输运可合作。",
        "risks": "压力响应慢、析出过大或二相贯通、台阶导致织构差异，退火还可能抹平实际氧与缺陷梯度。",
        "nextStep": "先在无样品时标定恒定阀设定和实际压力停留能力，再小规模长一对恒压与双段膜确认形貌，不急于铺满角图。",
        "queries": [
          "EuBCO deposition modulated oxygen pressure periodic oxygen pressure pulses Eu2O3 vortex pinning patent deposition anneal",
          "periodic oxygen pressure modulation during PLD EuBa2Cu3O7 Eu2O3 pulse oxygen pinning dissertation",
          "EuBCO Eu2O3 (Eu,Y)BCO multilayer rare earth mixed REBCO pulsed laser deposition pinning patent thesis"
        ],
        "remainingChecks": [
          "待查工业恒/变氧压过程控制、专利实施例和对照是否有相同空间周期设计；要核实氧压程序在母文非公开数据或未索引学位论文中是否有先例。"
        ],
        "priorArt": [
          {
            "title": "Enhanced pinning properties of EuBa₂Cu₃O₇–δ films with Eu₂O₃ nanoparticles fabricated by PLD",
            "url": "https://iss-archives.jp/isupercon.jp/iss2017/abstract/Abstract_WBP3.pdf",
            "overlap": "同材料、相同析出物的人工引入已有例。本项增加同靶氧压排序和深度相关对照。",
            "access": "会议公开摘要"
          },
          {
            "title": "Characteristic pinning properties of REBa₂Cu₃O₇–δ films by the PLD and RCE-DR process",
            "url": "https://www.dbpia.co.kr/journal/detail?nodeId=T15549571",
            "overlap": "学位论文明确讨论 Eu₂O₃ 纳米颗粒和退火钉扎，公开目录未给完全对应的生长排序。",
            "access": "公开题录与目录"
          },
          {
            "title": "Superconducting structure including mixed rare earth barium-copper compositions",
            "url": "https://patents.google.com/patent/US6602588B1/en",
            "overlap": "同一体系家族的 PLD 交替稀土层和角度 Ic 为接近先例，不支持将普通 REBCO 多层作新方向。",
            "access": "公开说明书相关实施例"
          },
          {
            "title": "Oxygen annealing: a tool for tailoring the pinning landscape in GdBCO thin films",
            "url": "https://publikationen.bibliothek.kit.edu/1000164730",
            "overlap": "比较 GdBCO 的退火压力和温度，提示退火是必要对照。",
            "access": "KIT 公开摘要"
          }
        ]
      },
      {
        "id": "vanadate-pr-nd-local-angle-control",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 3,
        "title": "用 Nd 部分取代超晶格 Pr 层，测试局域八面体转角和反铁磁有序是否可独立变化",
        "material": "(LaVO₃)ₘ/[(Pr₁₋ₓNdₓ)VO₃]ₙ；目标为稀土 A 位、Pr³⁺/Nd³⁺ 等价替换，界面偏析未知",
        "evidenceLevel": "母体 arXiv:2611.22861v1 图 1–6、IV Methods 与附录已读。候选未合成、未计算、未测量。",
        "question": "固定 m:n、平均厚度和外延约束时，Pr 层相邻稀土的收缩能否增大层内转动振幅而保持一个共同的 V 自旋转变？",
        "prediction": "在 V 接近 +3、单相赝立方外延且氧计量不变的区间，Nd³⁺ 比相同配位的 Pr³⁺ 更小，预计 Pr/Nd 层内部某些八面体转角和相应的 A 位反极位移增强。若界面耦合仍贯通，V 自旋转变应维持一个主要异常，但温度变化的符号先留给不同交换路径的实验判定。若出现两个可分辨且分别追随端元的 V 自旋异常，则反证共同有序仍维持。",
        "basis": "母体在 5–6 个晶胞尺度恢复界面畸变；选 Nd 是邻稀土微调，较 Lu 减少突变导致孪晶/不同取向的风险。保持 A 位价态可尽量不改 V 的名义 d² 计数；Nd 的 4f 局域磁矩及晶场与 Pr 不同，低温 4f 响应须与 V 区分。单离子半径不确定局部 V–O 键角、共价性和外延应变恢复。",
        "difference": "已有 LaVO₃/PrVO₃ 层序和氧化物应用；这里在相同周期和应变下把 Nd 选择性限制于原 Pr 层，并用相同平均组成但均匀分散 Nd 的超晶格排查平均化学压力。",
        "plan": [
          "先制备母体和两个稀 Nd 投料点，保持 La:总 B 层、m:n、初始接触层和总厚度。RHEED 与 XRD/RSM 验相及应变；STEM-EELS 映射 Nd/Pr/La 和 V 价态。",
          "在同一温场协议下量面内和面外 dM/dT，半级衍射或氧位敏感 STEM 量转动，并与 A 位位移独立比对。出现 V 自旋双峰时用层敏感磁衍射或共振散射分辨。"
        ],
        "controls": [
          "x=0 母体、同厚度 NdVO₃ 与 PrVO₃ 端元、同平均 Nd 但分布于两层的对照、空白 SrTiO₃。需先对不同半级峰做方位核对。"
        ],
        "falsifiers": [
          "若 Nd 不能限域至 Pr 原层、出现竞争相或 V 价态漂移，停止等价半径归因。",
          "若结构条件齐备后，层内实测倾斜和位移在误差内不变或反向，否定所选 Nd 设计下的结构趋势。",
          "若双转变能排除 4f 背景并分别与 V 端元相关，否定仍共同有序。"
        ],
        "feasibility": "需要能独立标定 Nd 束流的氧化物 MBE，先用厚端元验证相纯和 VO₃ 氧计量，基础 XRD/磁化可先筛，角分辨结构和层位点需合作。",
        "risks": "稀土混层、氧空位使 V 价态偏离、基底畴和小信号会改变异常，Nd/Pr 的 4f 信号可能掩盖 V 变化。",
        "nextStep": "先确认同机可重复生长 NdVO₃ 和 PrVO₃ 端元，并获取 Nd/Pr 的定量 EELS 谱线分离。",
        "queries": [
          "(LaVO3) (Pr,Nd)VO3 superlattice LaVO3 NdVO3 PrVO3 La Pr Nd solid solution vanadate strain antiferromagnetic",
          "LaVO3 PrVO3 NdVO3 superlattice vanadate orbital ordering film patent thesis"
        ],
        "remainingChecks": [
          "需进一步核对近邻专利、学位全文、超晶格会议论文的包容性，以及 Nd 混层是否已被报告。"
        ],
        "priorArt": [
          {
            "title": "Nanoscale Characterization of Atomic Positions in Orthorhombic Perovskite Thin Films",
            "url": "https://doi.org/10.1002/smll.202502538",
            "overlap": "正交薄膜畸变与 La/Pr 超晶格相关的既有工作。",
            "access": "出版者公开页"
          },
          {
            "title": "Exploring Mottness and Electronic Order in Strongly Correlated Vanadate Thin Films",
            "url": "https://digitalcommons.unf.edu/etd/1219/",
            "overlap": "MBE 学位论文比较 La/Sr 的随机合金与层结构，Sr 异价以及 O 缺位的效应与此不同。",
            "access": "高校题录与摘要"
          },
          {
            "title": "Synthesis, anion order and magnetic properties of RVO₃₋ₓNₓ perovskites",
            "url": "https://research.birmingham.ac.uk/en/publications/synthesis-anion-order-and-magnetic-properties-of-rvosub3xsubnsubx/",
            "overlap": "有 La、Pr、Nd 作为不同端元，但主体是阴离子氮化，并非相同的 VO₃ 层内 A 位设计。",
            "access": "机构题录与摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "单独声称静态添加 Eu₂O₃ 可提高 EuBCO 强场钉扎",
        "reason": "已找到直接样品工作，仅作近邻先例。",
        "url": "https://iss-archives.jp/isupercon.jp/iss2017/abstract/Abstract_WBP3.pdf"
      },
      {
        "title": "只做 LaVO₃/PrVO₃ 多周期并比较结构畸变",
        "reason": "已有这一路线的样品与 STEM/EELS 结果，且本期母体已实施。",
        "url": "https://arxiv.org/abs/2611.22861"
      }
    ]
  },
  {
    "date": "2026-11-17",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-17",
    "scope": "按 AE3T 全名与缩写、PbI₄/PbBr₄ 端元、I/Br 固溶及偶极激子检索论文、材料数据库、公开专利和学位论文。",
    "limitations": [
      "候选尚未合成或计算，新颖性、互溶、晶格稳定性和实际卤素占位待核。",
      "检索公开索引和近邻文献，未穷尽所有专利族和未索引学位论文。"
    ],
    "ideas": [
      {
        "id": "ae3t-halide-exciton-detuning",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在 (AE3T)PbI₄ 中稀量替 I 为 Br，检验可辐射偶极激子的失谐窗口",
        "material": "(AE3T)Pb(I₁₋ₓBrₓ)₄，先筛富 I 的稀 Br 区，端位/桥位选择性未知",
        "evidenceLevel": "本期母体正文、图 1–4、SI Note 2 和晶体学表已读。候选未合成、未计算、未测量。",
        "question": "保持 AE3T 双铵锚定和 n=1 框架时，Br 引入的无机带边移动能否控制低能杂化态的光学权重和密度蓝移？",
        "prediction": "若 Br 进入同相无机卤位且配体构象保持，较深的 Br 4p 成分可使无机价带相对有机前沿能级下移。无机吸收边预期优先蓝移；当局部能级失谐明显增大，低能杂化峰相对于层内峰的归一化吸收权重应下降。其密度蓝移与永久偶极可单独测量，不预设与光强同步。",
        "basis": "母体双激子谱、HSE+SOC 与 TDDFT 说明前沿态接近时有杂化，低能峰的角分辨与密度行为也不同。Br⁻ 与 I⁻ 同族同价，尺寸和 p 轨道、自旋轨道耦合不同；保持 Pb²⁺ 和配体不变可避免把 Sn 氧化与 Pb 位变化混入。比 Cl 更温和的尺寸差仅是筛选依据。卤位偏好、键角、层间氢键、无机价带真实漂移和配体构象都需验证。",
        "difference": "已有 AEnT–Pb 卤化物计算和同类混卤材料，不能把纯 Br 计算端元或常规混卤概念视为新发现。本案的可检验差别是固定实测 AE3T 碘化物构象后，通过同系列的吸收、角分辨与密度/外场联测区分杂化减弱和相分离。",
        "plan": [
          "用母体与至少两个稀 Br 投料作筛选，记录真实 x。单晶或取向粉末 XRD 查 n 相并精修构象，以 WDS 或适合薄片的校准元素图检验整体和局部 I/Br。",
          "同厚度、同取向下测低注入反射/PL、偏振角分辨及时间分辨扩散；做光照前后成分/光谱对照，条件允许再用双极垂直场区分谱重与 Stark 分裂。"
        ],
        "controls": [
          "未经取代的 AE3T 碘化物、AE2T 碘化物层内态参照、实际测得两个以上均匀低 x 成分；纯 Br 如可结晶仅作结构和能级对照。"
        ],
        "falsifiers": [
          "若出现双相、Br 只停留在表面，或 AE3T 转为另一主构象，停止失谐归因。",
          "在均匀同相且无机带边确已蓝移的条件下，若低能态归一化谱重在误差内保持或增强，否定这里的简单失谐趋势。",
          "若峰分裂或位移只在强光照后出现，优先检查混卤偏析与局部热漂。"
        ],
        "feasibility": "先做小批均匀性与台式光学，不必先搭时空激子扩散和电场设备；偏振傅里叶成像及瞬态扩散可合作。",
        "risks": "I/Br 真实进入量可能远小于投料，也可能造成局部卤素偏析、层间变形或相变；光学介电环境本身会改变取向读数。",
        "nextStep": "先在同一炉次建立母体和稀 Br 样品的结构与实际 x 分布，再评估哪一批可做低通量谱重测试。",
        "queries": [
          "AE3T PbI4 PbBr4 mixed halide dipolar exciton",
          "AE3T bromide iodide perovskite solid solution exciton",
          "oligothiophene mixed bromide iodide layered perovskite patent",
          "site:dukespace.lib.duke.edu oligothiophene hybrid halide perovskite carrier states dissertation"
        ],
        "remainingChecks": [
          "待核对不同配体命名下的未索引论文、纯 Br 端元是否已有实测同构晶体、以及相关专利独立权利要求的完整范围。"
        ],
        "priorArt": [
          {
            "title": "Tunable Semiconductors: Control over Carrier States and Excitations in Layered Hybrid Organic-Inorganic Perovskites",
            "url": "https://doi.org/10.1103/PhysRevLett.121.146401",
            "overlap": "已有改变有机和无机组分以调带边的设计。Duke 数据库另明确列出 all-anti AE3T–PbBr₄ 计算结构。",
            "access": "公开题录与关联计算数据库"
          },
          {
            "title": "Bis(aminoethyl)-terthiophene lead bromide",
            "url": "https://materials.hybrid3.duke.edu/materials/20",
            "overlap": "纯 Br、all-anti 构型的结构记录为计算来源，与本文顺式特征碘化物的实验晶体和富 I 固溶假设有别。",
            "access": "数据库配方、构型与来源"
          },
          {
            "title": "Impact of Dynamics and Disorder on Structure and Electronic Levels of Hybrid Organic-Inorganic Perovskites",
            "url": "https://dukespace.lib.duke.edu/bitstreams/c3797276-220e-410f-84bd-299b5ab58181/download",
            "overlap": "讨论 PEA 系列混卤调带隙，配体与目标激子证据不同。",
            "access": "学位论文公开目录与章节说明"
          },
          {
            "title": "Method for producing high quality, ultra-thin organic-inorganic hybrid perovskite",
            "url": "https://patents.google.com/patent/US9793056B1/en",
            "overlap": "可检索到涉及混卤卤化物的广泛技术描述，不提供本候选的定量偶极激子证据。",
            "access": "说明书相关段落与题录"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "把全 Br 的 (AE3T)PbBr₄ 端元作为全新结构",
        "reason": "已有 all-anti 计算结构和组分调带边的相关工作，端元仅保留为对照。",
        "url": "https://materials.hybrid3.duke.edu/materials/20"
      }
    ]
  },
  {
    "date": "2026-11-16",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-16",
    "scope": "按母体与假设配方、稀土位替换、目标物性、近邻相、公开专利和学位线索查新。",
    "limitations": [
      "候选尚未制备、计算或测量。公开查新存在覆盖边界，未确认稳定性、占位或新颖性。"
    ],
    "ideas": [
      {
        "id": "sr-eute4-cdw-memory",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "Eu 位稀量 Sr 替换能否保留 EuTe₄ 的室温非线性霍尔热滞回",
        "material": "Eu₁₋ₓSrₓTe₄，x 为稀量固溶筛选变量，拟占 Eu 位",
        "evidenceLevel": "基于本期 EuTe₄ v1 主文、图 1–4 和补充生长/输运。仅为物理假设。",
        "question": "若保留 Te 层与 CDW，稀释低温 Eu 磁矩后，室温横向二阶输运的温轨是否跟随 CDW 热历史？",
        "prediction": "若 Sr 均匀以二价占 Eu 位，低温单位配方的饱和磁矩应随实际 Sr 增加而下降；若高温信号主要由 Te 层极性结构及偏斜散射产生，在归一电导并控制畴构型后，300–340 K 应仍有相应张量通道的热滞回。若仅改变滞回宽度，优先检验成核与畴钉扎，勿直接归因于磁矩。",
        "basis": "与 Eu²⁺ 同电价的 Sr²⁺ 无 4f 局域磁矩，在相同配位下离子尺寸可作为近似匹配起点；相较 Ca、Ba，先选 Sr 以减小尺寸失配。使用 Te 阴离子网络不变的名义配方以少改变载流子计数和 Te 的 SOC。化学压力、局域键长、实际 Eu 价态、Sr 偏析、SrTe 或富 Te 竞争相都需实测。",
        "difference": "已报道 EuTe₄ 的压力与磁性、基于热循环的输运、以及薄膜工艺。这里交叉比较同价 Eu 位稀释与同温 SHG/横向二次电输运，保持组分和热史可追溯；未把二元 SrTe 或含氧的 SrTeO₄ 当同相端元。",
        "plan": [
          "用已知 Te 自熔剂窗口做母体和至少两个试探 Sr 投料梯度。XRD 或 Laue 定轴并查副相，用 WDS/横截面元素图测实际 Sr 和 Eu/Te，核验占位与价态。",
          "只在稀量单相确认后，做低温磁化和同批 300–340 K 的升降温 SHG/二次电压联测，并保持接触、热轨和纵向导电率可比。"
        ],
        "controls": [
          "母体同炉对照、不同实际 Sr 含量同厚度切片、母体的静水压力或应变作结构偏移参考；SrTe 仅作副相识别。"
        ],
        "falsifiers": [
          "若形成 SrTe、副相或再测发现 Sr 不进 Eu 位，停止物性归因。",
          "若二阶滞后随接触和热梯度变化而 SHG 或卫星峰没有可重复的伴随变化，暂停 CDW 热记忆解释。",
          "若位点、价态与真实组分均核实，室温信号仍随局域磁矩稀释快速消失，修正 Te 层主导假设。"
        ],
        "feasibility": "材料端先做 Te 助熔剂小批和台式 XRD/WDS。锁相二次电输运可低成本筛选，带温控偏振 SHG 可后续合作。",
        "risks": "Eu、Sr 占位与溶入概率未知；少量碲化物包裹及低温接触偏差都可能让组分趋势失真。须先完成化学和相的核对。",
        "nextStep": "先用母体两片建立同温循环的系统误差，再做稀掺相稳定和成分图。",
        "queries": [
          "EuTe4 SrTe4 Eu Sr substitution charge density wave solid solution nonlinear Hall patent",
          "EuTe4 Sr substitution thesis patents SrTe4 tetratelluride pressure",
          "EuTe4 strontium charge density wave telluride Sr site patent"
        ],
        "remainingChecks": [
          "已核公开期刊与母体预印本、专利和学位检索线索。尚未完成 Eu–Sr–Te 相图非英语条目、专利全文和未索引学位论文覆盖。"
        ],
        "priorArt": [
          {
            "title": "Magnetic, transport, and Raman properties of the layered charge density wave antiferromagnet EuTe4 under ambient and high pressures",
            "url": "https://doi.org/10.1016/j.mtphys.2026.102011",
            "overlap": "母体 Eu²⁺ 磁性和高压下 CDW 输运已有数据，给出外压对照。",
            "access": "出版者摘要及文章目录"
          },
          {
            "title": "Tailoring the Structure and Properties of Epitaxial Europium Tellurides on Si(100) through Substrate Temperature Control",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10672566/",
            "overlap": "已有 EuTe/EuTe₄ 薄膜生长与竞争相线索。",
            "access": "公开正文生长段"
          },
          {
            "title": "Synthesis, characterization and crystal structures of novel alkaline earth oxotellurates",
            "url": "https://repositum.tuwien.at/handle/20.500.12708/10596",
            "overlap": "含氧碲酸盐学位线索，不能用其结构推断无氧四碲化物互溶。",
            "access": "大学库题录与摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "以 Ca/Sr 同族替换本身作为双层锰酸盐的新组成",
        "reason": "Pr(Sr,Ca)₂Mn₂O₇ 的组成系列已有浮区晶体及结构、磁性对照。单纯复用已做组分并无明确的新变量。",
        "url": "https://www.sciencedirect.com/science/article/abs/pii/S0022024812002904"
      }
    ]
  },
  {
    "date": "2026-11-15",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-16",
    "scope": "补订时按材料、替代位点、目标物性和既有工艺查论文、预印本、学位与专利线索。",
    "limitations": [
      "公开网页限定查新；是否新颖以及候选结构能否制备、稳定和均匀仍需验证。"
    ],
    "ideas": [
      {
        "id": "si-isotope-depth-valley-hyperfine",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "在 ²⁸Si/SiGe 双量子点的量子阱中移动等剂量的 ²⁹Si 薄层",
        "material": "SiGe / ²⁸Si 量子阱（插入稀 ²⁹Si 同位素层） / SiGe；比较居中与靠近顶界面的两种深度",
        "evidenceLevel": "基于当期已读 Results、Methods 和图 1–4。候选结构未制备，未计算或测量。",
        "question": "在保持 Ge 组成和界面台阶分布可比的条件下，只移动核自旋同位素的深度，能否改变退相干而基本保留谷劈裂和轨道反交叉？",
        "prediction": "点电子的垂直包络向同位素薄层偏移时，归于这层的准静态超精细噪声应增强，Ramsey T₂* 倾向缩短。若界面分布与有效垂直场相同，谷劈裂分布对核自旋层位置的敏感度应小于退相干；预期不显著改变 (tc) 的校准关系。",
        "basis": "母体用残余 ²⁹Si 为 800 ppm 的 ²⁸Si 阱，单电子和双电子谱分开约束谷与自旋能标。²⁸Si 与 ²⁹Si 的电子价态、占位、共价尺度和 SOC 近似相同，后者的核自旋提供接触超精细耦合，贡献取决于波函数在该处的权重。相比引入 Ge 或 Sn，这一设计少改变化学压力和名义电子计数。实际同位素偏析、界面合金无序和磁噪声未知。",
        "difference": "已有同位素富集、扩散抑制和 Ge 剖面设计。这里固定总 ²⁹Si 面剂量和 Si/Ge 化学剖面，比较单个稀释层深度，并在同一点组合低频退相干、谷能谱与无脉冲杂化校准。",
        "plan": [
          "同一缓冲层和 Ge 配方外延对照片。用二次离子质谱或原子探针确认实际同位素剂量和深度；以 X 射线和截面 STEM 核对压应变、阱厚与 Si/Ge 界面。",
          "用同栅版图调等效电场和两点占据，配对测 Ramsey、回波、脉冲谱与电荷噪声；若层深差经热处理无法分辨，暂停制作低温器件。"
        ],
        "controls": [
          "无额外 ²⁹Si 的高纯 ²⁸Si 阱；总同位素量相同的稀均匀层、居中层与靠顶界面层；比较左右点并重复不同外延位置。"
        ],
        "falsifiers": [
          "如果确实移动了包络与同位素层的重叠，且灵敏度足以分辨退相干，但 Ramsey 和噪声无体系差异，则否定可分辨的核自旋层效应。",
          "若 Ge 剖面、缺陷或阱宽不同，或谱变化主要随电荷噪声而变，暂停核自旋归因。"
        ],
        "feasibility": "需要可切换同位素源的外延装置、同位素深度表征和稀释制冷低噪声电测。可先做材料鉴别片再决定是否制作双点。",
        "risks": "薄层扩散、实际剂量失配、无序主导谷分布，以及额外散射导致看不清自旋差别。",
        "nextStep": "先验证同剂量的两个深度剖面在器件热预算后能保持可分辨，再做单点 Ramsey 筛选。",
        "queries": [
          "Si SiGe isotope silicon 30Si interface mass valley splitting Si quantum well identical strain isotope quantum dots",
          "isotopically engineered 29Si delta layer SiGe quantum well valley splitting patent dissertation isotope position"
        ],
        "remainingChecks": [
          "已查公开论文、arXiv 对应版本、专利族与代尔夫特学位条目。待查同位素层位置的完整专利权利要求、内部制造资料和低温数据；未确认新颖性与可制备性。"
        ],
        "priorArt": [
          {
            "title": "Directly visualizing the energy level structure of quantum dot molecules",
            "url": "https://doi.org/10.1038/s41467-026-79672-6",
            "overlap": "母体量子阱及双点谱，未报告这一空间同位素系列。",
            "access": "已读公开正文"
          },
          {
            "title": "Atomistic Compositional Details and Their Importance for Spin Qubits in Isotope-Purified Silicon Quantum Wells",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11558133/",
            "overlap": "已有同位素与合金深度分辨，以及相干和谷分裂讨论。",
            "access": "公开论文题录、方法与摘要线索"
          },
          {
            "title": "Structures including an isotopically-depleted semiconductor layer",
            "url": "https://patents.google.com/patent/EP4618720A1/en",
            "overlap": "覆盖同位素富集层和退火扩散，尚未核清权利要求对本设计的相关性。",
            "access": "专利摘要与公开说明"
          },
          {
            "title": "Silicon/silicon-germanium heterostructures for spin-qubit quantum processors",
            "url": "https://doi.org/10.4233/uuid:955fab3d-fc33-4ccb-8c58-c6eaf7b56c9c",
            "overlap": "已有富集 Si 阱、谷劈裂及电荷噪声材料设计。",
            "access": "学位论文摘要与元数据"
          }
        ]
      }
    ],
    "rejected": []
  },
  {
    "date": "2026-11-14",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-16",
    "scope": "补订时按材料、替代位点、目标物性和既有工艺查论文、预印本、学位与专利线索。",
    "limitations": [
      "公开网页限定查新；是否新颖以及候选结构能否制备、稳定和均匀仍需验证。"
    ],
    "ideas": [
      {
        "id": "isotope-graphullerene-optics",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "以富集 ¹³C₆₀ 构筑 graphullerene，检验禁戒光学跃迁的零点贡献",
        "material": "(¹³C₆₀)∞ 与 (¹²C₆₀)∞ 的同构单层",
        "evidenceLevel": "基于 14 日理论摘要及既有结构论文；未制备、未计算、未测量。",
        "question": "保持连接拓扑和层数，改变振动质量能否减弱零点运动激活的吸收？",
        "prediction": "在力常数和对称性不变的谐振近似下，富 ¹³C 样品的相关振动频率应降低且零点位移减小；低温禁戒边的振子强度或声子相关红移应有同方向的可分辨变化。绝对能量差需要计算。",
        "basis": "换同位素可近似维持价电子、配位与 SOC，较重质量降低振动频率；静态共价结构可能保留，但相纯度、聚合方式和残留离子应逐片核对。比换 Si 更能隔离质量变量，避免改变共价拓扑和电荷补偿。",
        "difference": "已有天然丰度 graphullerene 的制备与 Raman、富 ¹³C 的分子晶体谱学。这里限定元素同位素富集的共价单层、低温光学边与声子强度联测。",
        "plan": [
          "以同一工艺分别处理天然丰度、¹²C/¹³C 富集对照；先做 Raman、AFM、偏振特征，必要时用选区衍射核验一致连接。",
          "同衬底测低温吸收/反射对比与温变，不从单条 PL 拟合声子零点贡献。"
        ],
        "controls": [
          "未聚合 C₆₀、天然丰度 graphullerene、同位素端点、至少两批同层厚样品。"
        ],
        "falsifiers": [
          "Raman 已确认质量变化但同层吸收边在可分辨精度内完全不变，否定可测的同位素效应假设。",
          "若连接拓扑或残留掺杂不同，停止进行归因。"
        ],
        "feasibility": "小样光谱和层数可先合作测试；富集 C₆₀ 原料与合成路线需先确认。",
        "risks": "低温吸收信号弱、样品尺寸小、链方向及残留物可能比同位素效应大。",
        "nextStep": "取得本期正文再估算光谱检测灵敏度；先复现母相 Raman。",
        "queries": [
          "graphullerene carbon isotope 13C60 optical transitions",
          "graphullerene phonon isotope fullerene polymer thesis patent"
        ],
        "remainingChecks": [
          "正文方法尚未取得，须排查其中是否已有同位素计算；化学制备相关专利全文未查完。"
        ],
        "priorArt": [
          {
            "title": "A few-layer covalent network of fullerenes",
            "url": "https://doi.org/10.1038/s41586-022-05401-w",
            "overlap": "已有结构制备、少层结构和振动表征，不能把同一连接拓扑当新材料。",
            "access": "正式正文及图注"
          },
          {
            "title": "Spectroscopic investigations of C60 fullerene and its endohedral derivatives",
            "url": "https://eprints.soton.ac.uk/455367/",
            "overlap": "已有分子 C₆₀ 同位素光谱线索，未等同聚合单层。",
            "access": "学位库摘要与结论"
          },
          {
            "title": "Vibrational Study of 13C-enriched C60 Crystals",
            "url": "https://arxiv.org/abs/cond-mat/9411032",
            "overlap": "富集分子晶体的振动光谱已研究。",
            "access": "arXiv 摘要"
          }
        ]
      }
    ],
    "rejected": []
  },
  {
    "date": "2026-11-13",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-16",
    "scope": "补订时按材料、替代位点、目标物性和既有工艺查论文、预印本、学位与专利线索。",
    "limitations": [
      "公开网页限定查新；是否新颖以及候选结构能否制备、稳定和均匀仍需验证。"
    ],
    "ideas": [
      {
        "id": "remote-mose2-moire-kondo",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 1,
        "title": "以 MoSe₂ 替换 WS₂/WSe₂/WSe₂ 中的远端 WSe₂",
        "material": "WS₂/WSe₂/MoSe₂ 顺序固定的范德华三层",
        "evidenceLevel": "基于已读母相；未堆叠、未计算、未测量。",
        "question": "保持近层莫尔势时，仅改变远端的价带与自旋轨道耦合，能否使绝缘异常在双栅图中移动？",
        "prediction": "只有远层参与占据且同样存在 ν总=2 的填充控制时，才预期近藤型信号仍能成立；其最大能隙对应失谐、电场闭隙边界会随远端换层而改变。若远层不填充，预期相应异常消失。",
        "basis": "母相的热力学跳变约 3–4 meV，且与 ν总=2 及远层占据相关。W 与 Mo 同族且同硒化物价电子计数类似，但 W 5d 与 Mo 4d 的 SOC、价带错位和隧穿不同；保持近层 WSe₂ 避免同时改变原短周期莫尔势。层距、重构及局域层应变仍未知。",
        "difference": "最近邻 1L WS₂ / 2L WSe₂、MoTe₂/WSe₂ 和 WSe₂/MoSe₂ 两层已经报道。此处固定近层并只换远端色散层，直接判别占据重排。",
        "plan": [
          "先测分层 Raman、SHG、低温电荷转移能，核对近零扭角和远端近反向取向。",
          "同栅介质做对照三层、无远层和换层三层，按实际莫尔密度校准再比较 MIM/四端输运与热力学能标。"
        ],
        "controls": [
          "母相、无远层样品、远端 MoSe₂ 与 WSe₂ 单层光谱，以及反向堆叠。"
        ],
        "falsifiers": [
          "Gate 达安全范围仍没有远端空穴或近层莫尔特征消失，停止对近藤耦合作参数比较。",
          "若远端已被占据但所有填充和场边界与母相在误差内一致，则否定可分辨的失谐迁移预测。"
        ],
        "feasibility": "干转移和光谱可先验证，低温双栅 MIM 与输运需专门条件。",
        "risks": "带偏置与竞争谷态可能让远端承担局域角色，气泡与电荷杂质也可抹平绝缘响应。",
        "nextStep": "优先测双层 WSe₂/MoSe₂ 在预期栅场范围内的带边重叠。",
        "queries": [
          "WS2 WSe2 MoSe2 trilayer Kondo",
          "WS2/WSe2/MoSe2 remote layer charge transfer moire patent dissertation",
          "WSe2 MoSe2 hole filling heavy fermion"
        ],
        "remainingChecks": [
          "未清完不同堆叠写法和未索引论文的权利要求；近邻工作全文待复看。"
        ],
        "priorArt": [
          {
            "title": "Signatures of a Kondo insulator in a multilayer moiré Superlattice",
            "url": "https://doi.org/10.1038/s41467-026-78687-3",
            "overlap": "已有同硒化物远层母相。",
            "access": "出版者接受后正文"
          },
          {
            "title": "Controlled synthesis and transfer of large area heterostructures made of bilayer and multilayer transition metal dichalocogenides",
            "url": "https://patents.google.com/patent/US9806164B1/en",
            "overlap": "涉及部分所需两层组合及一般多层堆叠，不足以排除特定三层物性试验。",
            "access": "专利说明和摘要"
          },
          {
            "title": "Emergence of a Symmetry-Broken Chern Insulator near a Moiré Kondo Breakdown",
            "url": "https://doi.org/10.1103/szcj-44xj",
            "overlap": "既有 MoTe₂/WSe₂ 莫尔近藤体系。",
            "access": "正式 PDF 与摘要"
          }
        ]
      },
      {
        "id": "sige-sn-eupd2-elastic",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 5,
        "title": "在 EuPd₂(Si,Ge)₂ 的 Si/Ge 位点加入微量 Sn",
        "material": "EuPd₂(Si₀.₈₉₋ᵧGe₀.₁₁Snᵧ)₂，y 为试验变量",
        "evidenceLevel": "基于 13 日公告的已读母相；未合成、未计算、未测量。",
        "question": "保留四方单相时，较大 p 区元素少量进入 Si/Ge 位点，会改变三临界压力，还是先展宽成分相关峰？",
        "prediction": "若 Sn 形成均匀同位点固溶且主要表现为负化学压力，与原 Ge 实测值匹配的样品可预期压缩率主峰偏向更高实际压力。若在校正体积后仍显著偏离或只增宽，则局域杂化、取代无序或竞争结构优先。",
        "basis": "母相在约 14 MPa、41 K 有压缩率增强，成分偏析可造成次峰。Sn 与 Si/Ge 同族可保持名义电子计数，但更大共价尺寸、更强 SOC 和不同 Pd–p 杂化会影响 Eu 价态。避免在 Eu 位用稀土替代，保留磁位点；Sn 具体占位、端元结构及互溶未知。",
        "difference": "已报道 EuPd₂Si₂ 的 Ge 以及 Pd/Au 材料调节；该设想限定固定实测 Ge、少量 Sn，并将 a/c 压缩率与实测晶格对比。",
        "plan": [
          "先做小量低掺杂筛选，XRD 全谱查副相，WDS 扫测母晶、头尾和片内 Sn/Ge.",
          "单相样品同机做 a/c 等温压扫与电输运，比较外压匹配晶格后的峰位及峰宽。"
        ],
        "controls": [
          "母相、至少两个稀 Sn 成分、母相在多个压力下对照；Sn 端元如异结构仅作竞争相对照。"
        ],
        "falsifiers": [
          "占位无法证实、明显锡析出或 Ge 随 Sn 漂移大于对照误差时停止。",
          "结构与实际成分可匹配但峰位方向相反，否定单纯负化学压力解释。"
        ],
        "feasibility": "先低成本做结构成分筛查。精密氦气压力膨胀需合作。",
        "risks": "三临界窗口压力很窄，少量偏析或残余 Sn 都可能造成伪峰。",
        "nextStep": "查清 Eu–Pd–Sn 竞争相和本组三元坐标，再决定是否做微量增量。",
        "queries": [
          "EuPd2Si2 Ge Sn solid solution elastic tricritical",
          "EuPd2(SiGeSn)2 valence pressure EuPd2Sn2 patent thesis"
        ],
        "remainingChecks": [
          "专利和非英语数据库未系统覆盖，含 Sn 的相图、局部配位、可溶性均待查。"
        ],
        "priorArt": [
          {
            "title": "Elastic tricriticality at the collapse of magnetic order in a valence fluctuating Eu-based compound",
            "url": "https://arxiv.org/html/2611.15984v1",
            "overlap": "已有 Ge 固溶、偏析和弹性实验。",
            "access": "已读正文及 SI"
          },
          {
            "title": "Goethe University Frankfurt research data archive",
            "url": "https://gude.uni-frankfurt.de/browse/dateissued?scope=f2e31429-119d-406c-86ea-49540c14701d",
            "overlap": "已报道 Au、Ge 替换单晶，当前查新与其区分。",
            "access": "机构数据题录"
          }
        ]
      }
    ],
    "rejected": []
  },
  {
    "date": "2026-11-12",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-12",
    "scope": "从 AgCrP₂S₆ 的链内与三维有序温标出发提出低 Se 取代假设；专利与全文查新尚未完成。",
    "limitations": [
      "假设尚未合成、计算或测量，固溶范围、位点占据、稳定性及新颖性待验证。"
    ],
    "ideas": [
      {
        "id": "agcrp2s6-low-se-exchange-dimensionality",
        "kind": "material",
        "status": "needs-review",
        "title": "在 AgCrP₂(S₁₋ₓSeₓ)₆ 的硫化物端测试交换维度",
        "material": "名义 AgCrP₂(S₁₋ₓSeₓ)₆，先筛 x=0、0.025、0.05、0.10；实际 x 与 S/Se 位点待测。",
        "evidenceLevel": "母体 v1 图 1–10 与第 II–V 节已读。已知 Se 端元另有实验报道。混晶和趋势尚未计算、合成或测量。",
        "question": "在保留母体 P2/a 与 Cr 链拓扑的低 Se 区间，能否改变三维有序的相对强度，同时保持明显的高温链关联？",
        "prediction": "若更易极化的 Se 使跨链/层交换相对链内更强，T_N/Tχ,max 将随实测 Se 比上升，而高温磁化率宽峰仍存在。若比值下降或不变，可能是键长拉大、不同交换符号相消或取代无序主导，需用结构和局域谱重新区分。",
        "basis": "Se 与 S 同族，均假设为二价阴离子，等价取代不需要名义电荷补偿，Cr³⁺的 3d³ 磁矩预期保留。相同配位下 Se 较大、4p 较弥散且自旋轨道效应可更明显，Cr–Ch–Cr 键角与层间 Ch–Ch 重叠可能同时变化。选择少量 Se 而非 Te 可减少尺寸与价带改动；相比 Cu/Ag 置换，先保留阳离子链拓扑，但仍需实测。",
        "difference": "S 与 Se 端元已有结构磁性研究，已知 Se 端元的结构不同。这里限定母体结构保留的低 Se 区，联合实际成分、链温标及 ³¹P 静态/动态谱检验相对交换。",
        "plan": [
          "先计算或对照已有两个端元晶体学，再用母体与两个低名义浓度试样做最小筛选。",
          "粉末 XRD 与单晶衍射确定相与链排布，EPMA/WDS 做片内和多晶片 S/Se、Ag/Cr 图，检查输运分馏。",
          "相纯后沿同轴测 χ(T)、M(H) 和 ³¹P 谱，记录宽峰、T_N、Hsf 与线宽；需要直接拟合交换时再做中子。"
        ],
        "controls": [
          "同炉母体和独立重复；已知 Se 端元作对照但不用于线性外推",
          "等方向、等场强、等温窗；固定 ³¹P 频率标定",
          "匹配氧化历史和片厚，分离空间偏析"
        ],
        "falsifiers": [
          "若出现 Se 富集相、由 P2/a 转结构或没有可核验的实际取代，停止对母体链交换的解释。",
          "若核相后 T_N/Tχ,max 无可重复的上升，否定所提趋势。若峰显著展宽或分裂，先验证无序与多相再判断。"
        ],
        "feasibility": "有 CVT、衍射和微探针即可初筛，低温定向核磁需要专项设备。",
        "risks": "已知端元空间群不同，存在窄固溶、分相、输运分馏和局域键角变化抵消的风险。",
        "nextStep": "从母体与两个最低名义 Se 含量对照开始。满足组成均匀且晶体结构不变后再投入核磁机时。",
        "queries": [
          "2026-11-12 AgCrP2S6 AgCrP2Se6 selenium substitution",
          "2026-11-12 AgCrP2(S1-xSex)6 / AgCrP2S6-xSex mixed solid solution",
          "2026-11-12 AgCrP2S6 AgCrP2Se6 thesis patent magnetic NMR"
        ],
        "remainingChecks": [
          "相图、非英文混晶与专利全文需继续查；检索到的电阻器件专利主要涉及母体，权利要求待核。",
          "还需确认低 Se 配位和不同硫位点的偏好。"
        ],
        "priorArt": [
          {
            "url": "https://doi.org/10.1021/acs.jpcc.3c07433",
            "title": "Structural, Magnetic, and Optical Properties of the van der Waals Antiferromagnet AgCrP₂Se₆",
            "overlap": "已发表 Se 端元的结构、磁性、热容和光谱，空间群 P3₁12，约 42 K 有序。",
            "access": "出版社摘要及补充目录"
          },
          {
            "url": "https://doi.org/10.1039/D5TC03093E",
            "title": "Antipolar and short- and long-range magnetic ordering in quasi-two-dimensional AgCrP₂S₆",
            "overlap": "母体短程和长程磁性、声子，以及与两个近邻端元的比较。",
            "access": "RSC 公开稿片段"
          },
          {
            "url": "https://nbn-resolving.org/urn:nbn:de:bsz:14-qucosa2-751618",
            "title": "Crystal Growth, Structure and Anisotropic Magnetic Properties of Quasi-2D Materials",
            "overlap": "博士论文包含 AgCrP₂S₆ 与 CuCrP₂S₆ 生长和各向异性磁性。",
            "access": "机构仓储摘要"
          },
          {
            "url": "https://lib-repo.pnu.edu.ua/bitstream/123456789/7129/1/755-2371-1-SM.pdf",
            "title": "CuCrP₂S₆–AgCrP₂S₆ 系统固溶区域研究",
            "overlap": "已有 Cu/Ag 端元之间固溶相图线索，不能把阳离子混晶当新概念。",
            "access": "机构仓储图和文献线索"
          }
        ],
        "paperIndex": 2
      }
    ],
    "rejected": [
      {
        "title": "将 AgCrP₂Se₆ 端元本身列为新材料",
        "url": "https://doi.org/10.1021/acs.jpcc.3c07433",
        "reason": "端元已合成并完成结构、磁学及光谱表征。"
      }
    ]
  },
  {
    "date": "2026-11-11",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-11",
    "scope": "根据本期 TbFeO₃ 正式正文和公开补充数据，提出同价 A 位稀释的可证伪假说。仅限本轮可访问来源，查新未完成。",
    "limitations": [
      "未合成、未计算、未测量；未验证新颖性、固溶范围或稳定性。普通的混合稀土正交铁氧体已有大量报道。"
    ],
    "ideas": [
      {
        "id": "tb-y-orthoferrite-raman-decoupling",
        "kind": "material",
        "status": "needs-review",
        "title": "用 Tb₁₋ₓYₓFeO₃ 分离稀土磁矩与晶格化学压力",
        "material": "名义 Tb₁₋ₓYₓFeO₃；先比较 x=0、0.05、0.10 与 YFeO₃；以实测 A 位比例为准",
        "evidenceLevel": "读过母体 APS II–IV、图 1、7–9 和公开补充；候选未合成、计算或测量。",
        "question": "若保留正交 FeO₆ 骨架而减少 Tb 4f 磁矩，约 175 K 的宽 Raman 信号能否与 a 轴主导的负热膨胀解耦？",
        "prediction": "若宽带主要依赖 Tb–Fe 关联，实际 Y 增加时，按同一非异常声子强度归一后的宽带应减弱，双磁振子可较少改变；若同时观察到 a 轴符号保留，则支持宽带和平均热膨胀至少部分解耦。若宽带与八面体倾角或应变共同变化，转而检验结构基线。",
        "basis": "Tb³⁺与 Y³⁺ 为相同形式价，预期在相同 A 位配位下尺寸相近，Y³⁺无局域 4f 磁矩且不直接替掉 Fe³⁺。因此比换进有 4f 的 Dy³⁺或改 Fe 的价更适合首轮拆分 Tb–Fe 与 Fe–Fe 贡献。Y 与 Tb 的局域配位及半径仍非完全相同，可能改变键角、局域应变和氧缺陷；此处未假定电子数、磁交换或晶相必然保持。",
        "difference": "区别在于对实际 Y 占位做同炉梯度，同时量化约 175 K 的 Raman 谱权、两磁振子参照和有符号的轴向晶格响应。既有单一端元和 Sm/Tb、Dy/Tb 研究不等价，仍需核查是否已有直接等效研究。",
        "plan": [
          "先用固相法平行制备两炉 x=0 与低 Y 候选；记录气氛、保温、压片、粒径和测量热史。",
          "用粉末衍射核相，EPMA/WDS 查 Tb:Y 和偏析；监控 Fe/O 计量，若占位和氧计量无法区分，不做磁性因果归因。",
          "同一批样品做校准后的 5–303 K XRD、低功率 Raman 与磁化；重点对比 175 K 附近的谱权和体积/轴向变化。"
        ],
        "controls": [
          "同热史的无 Y 母相，YFeO₃ 端元用作 Fe 骨架参照",
          "相同 Raman 几何、功率与归一；以独立装样和同一标准校正 XRD",
          "若有条件，以母体小范围机械压力作只有结构扰动的近似对照"
        ],
        "falsifiers": [
          "Y 不固溶、分相、氧含量随 x 显著变化或母体自身 ΔV 不能重现时停止该轮机制解释。",
          "若宽带强度在确认占位且结构近似不变时无系统趋势，则弱化 Tb 磁稀释假说；如归一只随选取背景改变，先否定当前取谱判据。"
        ],
        "feasibility": "首轮为常规箱炉、EPMA/PXRD 与温变 Raman；需要足够稳定的低温衍射平台。若粉末结果可重复，再考虑单晶和偏振测量。",
        "risks": "竞争铁氧体或局域氧非化学计量；样品粒径、弹性应变与平均热膨胀量级相近；微量偏析会使名义 x 失去物理意义。",
        "nextStep": "先重现无 Y 母体的各轴温变符号和宽 Raman 线，随后并行做最低档替换；未过核相与重复性门槛前不扩大配方。",
        "queries": [
          "2026-11-11：Tb1-xYxFeO3 / YxTb1-xFeO3 orthoferrite magnetism Raman",
          "2026-11-11：TbFeO3 YFeO3 solid solution negative thermal expansion / Raman",
          "2026-11-11：Google Patents TbFeO3 orthoferrite yttrium；大学仓储 TbFeO3 orthoferrite thesis spin phonon"
        ],
        "remainingChecks": [
          "专利权利要求、非英文学位全文、带空格和不同化学式索引的组合尚待查；未找到直接证据不能证明未做过。",
          "低 Y 固溶度、实际配位、氧计量和 XRD 系统误差尚未验证。"
        ],
        "priorArt": [
          {
            "url": "https://www.nature.com/articles/s41598-022-13097-1",
            "title": "Magnetostructural coupling in RFeO₃ (R = Nd, Tb, Eu and Gd)",
            "overlap": "端元正交铁氧体已开展 Raman、磁性、结构关联。",
            "access": "出版者开放页面"
          },
          {
            "url": "https://eprints.lancs.ac.uk/id/eprint/226042/",
            "title": "Lattice dynamics and mixing of polar phonons in the rare-earth orthoferrite TbFeO₃",
            "overlap": "母体单晶偏振 IR/Raman、模归属，提醒某些 Raman 模未显示强自旋声子耦合。",
            "access": "大学机构公开稿与摘要"
          },
          {
            "url": "https://eprints.lancs.ac.uk/id/eprint/234269/1/manuscript_SmTbFeO3.pdf",
            "title": "Spin and lattice dynamics at the spin-reorientation transitions in Sm₀.₅₅Tb₀.₄₅FeO₃",
            "overlap": "混稀土组成的自旋重取向与声子已研究；Sm 带磁，与 Y 稀释假说不等价。",
            "access": "大学机构公开稿"
          },
          {
            "url": "https://eprints.lancs.ac.uk/id/eprint/231254/1/2025_Vovk_PhD.pdf",
            "title": "Vovk 博士论文：TbFeO₃ 自旋重取向",
            "overlap": "可查到非 Kramers 离子、Tb/Fe 与超快响应章节；未据此排除所有混晶先例。",
            "access": "学位论文概要与章节线索"
          }
        ],
        "paperIndex": 1
      }
    ],
    "rejected": [
      {
        "title": "把 Fe₃₋ₓGaₓBO₆ 和 Fe₃₋ₓAlₓBO₆ 的一般稀释作为新材料",
        "url": "https://journals.ioffe.ru/ftt/2003/11/p2025-2027.pdf",
        "reason": "既有资料明确报告 Ga/Al 替换会改变奈尔温度及重取向温度，排除一般配方。"
      }
    ]
  },
  {
    "date": "2026-11-10",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-10",
    "scope": "本期可证伪的材料假设，查新待续。",
    "limitations": [
      "所有候选未合成或计算。Co/Zn 已有组成系列，增量假说仅限相保留的低 Zn 极限与二聚体响应。"
    ],
    "ideas": [
      {
        "id": "rose-phase-dilute-zn-dimer",
        "kind": "material",
        "status": "needs-review",
        "title": "以低 Zn 稀释检验玫瑰相焦磷酸钴钠的二聚磁性",
        "material": "名义 Na₂Co₁₋ₓZnₓP₂O₇，x=0、0.02、0.05 为筛选档；以实测组成为准",
        "evidenceLevel": "母体公开正文 II 与图 1–4 已读。假说未合成、未计算、未测量。",
        "question": "若只在保持玫瑰相且 Zn 确实进入 Co 位的条件下稀释，能否从新增低温 Curie 项与宽热容峰减弱分离二聚体断裂和相变？",
        "prediction": "对随机的低浓度等价 Co 位替换，完整 Co–Co 对的比例在简单计数下为 (1−x)²。若低能响应主要由被打断的二聚体引起，低温顺磁尾应随实际 x 增强，宽热容特征的磁熵按完整对的比例下降。该计数是零阶对照，交换、位点偏好与团簇可使其失效。",
        "basis": "母体论文将约 2.2 K 宽热容峰和各向异性联系到受挫的 Co²⁺ 二聚。Zn²⁺ 为 d¹⁰ 无自旋，同价时无需名义电荷补偿。在相同八面体环境下离子尺寸相近，仍可能改变局部配位、键角和交换路径。Zn 与 Co 的配位偏好及实际固溶度未知。高 Zn 已报道正交或四方竞争相，不能把端元视为三斜同构。",
        "difference": "既有 Co/Zn 固溶研究已覆盖 x=0.25 起的系列及多型。候选限定为熔体获得、经验证的低 Zn 三斜玫瑰相与亚开尔文断二聚体的定量对照；不把泛 Co/Zn 配方当新材料。",
        "plan": [
          "先复现母体和两档低 x；同一 Pt 坩埚路线记录冷却和晶片分离批次。",
          "用 PXRD、SCXRD 和 EPMA/WDS 成分图核相、占位趋势与偏析。若平均占位不敏感，先比较多个晶片并考虑局域探针。",
          "同取向量低温磁化与热容，测至低于母体宽峰足够多，按实际 Co 摩尔数和完整对数分别归一。"
        ],
        "controls": [
          "x=0 的同炉玫瑰相",
          "Zn 端元作衍射参考，不用作直接等结构声子基线",
          "已报道高 Zn 多型与同批蓝相母体作为杂相对照"
        ],
        "falsifiers": [
          "若 WDS 未检出目标替换、或出现蓝相/富 Zn 分相，停止磁性归因。",
          "单相且 x 可测时，如未出现可重复的新增顺磁尾，简单的随机断二聚体假设需修正。"
        ],
        "feasibility": "Pt 坩埚、箱炉、PXRD、Laue 和 EPMA 可完成首轮；亚开尔文量热需稀释机或低温插入件。",
        "risks": "Zn 有位点偏好及偏析风险；微量蓝相的低温贡献、残余应变、Co 价态及基线差异可伪装成稀释响应。",
        "nextStep": "先做母体与最低掺杂各一炉，核相和实际 Zn 后决定是否预约亚开尔文平台。",
        "queries": [
          "2026-11-10 Na2CoP2O7 Zn substitution rose dimer magnetism patent thesis",
          "2026-11-10 Na2ZnP2O7 Na2CoP2O7 polymorph Co Zn P-1",
          "2026-11-10 Na2Co1-xZnxP2O7 rose triclinic magnetic; patents.google.com Na2CoP2O7 Zn"
        ],
        "remainingChecks": [
          "专利全文、学位附录和低 x 系列完整磁性数据待复核。",
          "未验证新颖性、相稳定性、固溶度或可合成性。"
        ],
        "priorArt": [
          {
            "url": "https://doi.org/10.1021/acs.jpcc.1c08753",
            "title": "Polymorphism in Na₂(Co/Zn)P₂O₇ and Na₂(Co/Fe)P₂O₇ Pyrophosphates",
            "overlap": "已有 Co/Zn 混晶和 x=0.25、0.50、0.75 的衍射/NMR，列出多型随组成转变。",
            "access": "可见表 2 与结论；访问来源待复核"
          },
          {
            "url": "https://apo.ansto.gov.au/items/13ef092a-5b7c-4727-ab71-d69444c46a95",
            "title": "Polymorphism and temperature-induced phase transitions of Na₂CoP₂O₇",
            "overlap": "原位中子衍射说明熔体冷却与玫瑰相形成。",
            "access": "ANSTO 机构仓储摘要"
          },
          {
            "url": "https://theses.fr/2010BOR13992.pdf",
            "title": "Na₂ZnP₂O₇ 单晶相关学位论文",
            "overlap": "含纯与掺杂焦磷酸锌钠生长及晶体化学。",
            "access": "检索到章节线索，待核全文"
          },
          {
            "url": "https://patents.google.com/patent/WO2019003904A1/en",
            "title": "Positive electrode active material for sodium-ion secondary battery",
            "overlap": "列出三斜和正交 Na₂CoP₂O₇ 正极，目标是电化学；公开组成片段未给低 Zn 三斜相亚开尔文二聚稀释实验。",
            "access": "公开专利摘要与组成片段"
          },
          {
            "url": "https://doi.org/10.1002/anie.201601022",
            "title": "Defect-Controlled Formation of Triclinic Na₂CoP₂O₇ for 4 V Sodium-Ion Batteries",
            "overlap": "三斜 Na₂CoP₂O₇ 可通过缺陷条件选择；应以缺陷和多型对照排除磁性假信号。",
            "access": "出版页摘要"
          }
        ],
        "paperIndex": 9
      }
    ],
    "rejected": [
      {
        "title": "泛 Co/Zn 焦磷酸盐固溶配方",
        "url": "https://doi.org/10.1021/acs.jpcc.1c08753",
        "reason": "已有组成、多型和结构研究，排除作为新材料主张。"
      },
      {
        "title": "将 Mo 掺杂 2M‑WS₂ 作为新组成",
        "url": "https://doi.org/10.1039/D0DT04313C",
        "reason": "已有实验组成系列与超导性质。"
      }
    ]
  },
  {
    "date": "2026-11-09",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-09",
    "scope": "已知 CrSBr–Cl 固溶体的低温高压极性相边界实验，待查新。",
    "limitations": [
      "未开展候选实验或计算。CrSBr–Cl 固溶及其磁性已见报道，不能称新化合物。",
      "限于本次正式和开放档案检索，专利和学位全文覆盖未穷尽。"
    ],
    "ideas": [
      {
        "id": "crsbr-cl-polar-phase-control",
        "kind": "material",
        "status": "needs-review",
        "title": "利用已知 CrSBr₁₋ₓClₓ 固溶体检验高压极性相是否由化学压力主导",
        "material": "CrSBr₁₋ₓClₓ，优先母体及低 Cl 两档；测实际 x",
        "evidenceLevel": "母体压力正文、Methods和主图已读。固溶系列已有制备，所提极性相图尚未完成查新或实验。",
        "question": "沿母体 Pmmn→P2₁/m→Pmm2 路径，低 Cl 引起的局部压缩是否能用单一体积映射平移极性相界？",
        "prediction": "若几何化学压力是主因，按晶格轴压缩或单位胞体积匹配后，低Cl和母体的结构转变应更接近。若平移不能重合且卤素位共价性改变，则交换与层间滑移能需分开考虑。若衍射极性和偏振SHG不共现，先排查孪晶、局部应力或体相贡献过弱。",
        "basis": "母体CVT单晶在约1.5和6.5 GPa出现两个对称性变化。Cl⁻和Br⁻同族同价，比较相同配位下 Cl⁻ 较小且 3p 比 Br 4p 局域，减弱重卤素自旋轨道项的同时改变共价性与层间轨道重叠。名义替换无载流子补偿要求。旧文已表明磁交换随合金化可变，因此不能只按一个标量体积解释。需核实际占位和均匀性。",
        "difference": "既有 CVT 合金及磁性、常压结构和静水压物性不能重复包装。待查新目标严格限于低温高压极性空间群相界随低Cl含量的变化和体积匹配的双重对照。",
        "plan": [
          "优先采用已知CVT合金路线，WDS/SCXRD核实际Cl与Br占位。",
          "同炉多片同轴装载，在He介质下低温高压衍射并同时记录卸压。",
          "以偏振SHG交叉查反演破缺，先比较母体和低Cl，再拟合成分、压力、轴向应变三维关系。"
        ],
        "controls": [
          "x=0 母体，已知低Cl样品与未加压同成分",
          "压力、体积及各轴晶格常数分别匹配",
          "加压和卸压，换一片和换装样方向"
        ],
        "falsifiers": [
          "若组成分区或竞争相超过实验分辨限，暂停相界解释。",
          "若峰裂分只随非静水装载出现，且反射统计与SHG均不支持极性，放弃相变结论。"
        ],
        "feasibility": "生长与常压表征可先做。低温同步辐射、DAC和SHG需要平台联合。",
        "risks": "高Cl掺入受限，已有高投料出现 Cr 卤化物与 Cr₂S₃。卤素挥发、取向与 He/酒精介质差异不可忽略。",
        "nextStep": "选择一块已知低Cl单晶和母体做同批常压成分、晶格和偏振Raman，明确下一次高压结构测量的相界判据。",
        "queries": [
          "2026-11-09 CrSBr1-xClx CrSBr CrSCl Cl substitution pressure Pmm2 polar structure",
          "2026-11-09 CrSBr pressure high-pressure diffraction polarity Raman alloy patent thesis"
        ],
        "remainingChecks": [
          "需逐表核相关压力合金文章与专利权利要求，尤其已有的低温DAC结构精修。"
        ],
        "priorArt": [
          {
            "url": "https://arxiv.org/abs/2611.09202",
            "title": "Pressure-induced symmetry breaking and polarity in the van der Waals magnet CrSBr",
            "overlap": "给无Cl母体结构转变及压力光谱。",
            "access": "公开主文 Methods 与图已读"
          },
          {
            "url": "https://doi.org/10.1002/apxr.202300036",
            "title": "Designing Magnetic Properties in CrSBr through Hydrostatic Pressure and Ligand Substitution",
            "overlap": "已制 x=0–0.67 CVT 合金，研究化学与物理压力的磁性作用。",
            "access": "正式HTML与表1核对，非本期独立收录"
          },
          {
            "url": "https://doi.org/10.1016/S0025-5408(00)00433-5",
            "title": "Preparation and crystal structure of quaternary chromium sulfide halide CrSBr0.67Cl0.33",
            "overlap": "已报道具体固溶相和Pmmn。",
            "access": "出版社摘要核读"
          },
          {
            "url": "https://fileserver-az.core.ac.uk/download/482689577.pdf",
            "title": "Two-Dimensional Magnetoelectronic Van Der Waals Compounds",
            "overlap": "学位论文第6章已有合金、位点和交换问题。",
            "access": "章节摘要和6.5.1检索线索"
          }
        ],
        "paperIndex": 2
      }
    ],
    "rejected": [
      {
        "title": "把 CrSBr₁₋ₓClₓ 一般固溶和磁性调控称作新发现",
        "url": "https://doi.org/10.1002/apxr.202300036",
        "reason": "此前已制备并测量，保留低温高压极性结构的独立检验。"
      }
    ]
  },
  {
    "date": "2026-11-08",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-09",
    "scope": "固定 Ca、少量 Zr 取代 Ti 的低温电光假设，待进一步查新。",
    "limitations": [
      "该候选未合成、未计算、未测量。已存在 BCTZ 体系，候选新意仅针对指定组分和低温对照。"
    ],
    "ideas": [
      {
        "id": "bcto-zr-quantum-plateau",
        "kind": "material",
        "status": "needs-review",
        "title": "少量 Zr 替换 Ba₀.₇₇Ca₀.₂₃TiO₃ 的 Ti 位，检验低温电光平台与局域无序",
        "material": "(Ba₀.₇₇Ca₀.₂₃)(Ti₁₋ᵧZrᵧ)O₃；y=0、0.01、0.03 为筛选点",
        "evidenceLevel": "母体成分仅为已读作者稿的模型，实测母体为应变 BaTiO₃；本系列未合成、计算或测量",
        "question": "在固定 A 位比例和膜应变时，少量同价 Zr⁴⁺ 是否能改变低温相界而保留低损耗的 Pockels 平台？",
        "prediction": "若主要是局域八面体几何改变，随实际 Zr 含量移动的介电和极化相界应与低温 r_eff 转折一起移动。若无序主导，可能出现频率色散增大、回线变宽和平台变钝，不能按均匀化学压力解释。",
        "basis": "Ti 与 Zr 同族，同为六配位的名义 +4 时，Zr 离子半径较大；3d/4d 杂化改变局部键长、位移势和随机弹性场。价电子计数不要求净补偿，但氧亏会掩盖效应。Ba/Ca 保持固定便于把 A 位化学压力与 B 位调节分开。具体位点、氧缺位、应变和固溶稳定仍需实测。母体图3观测应变BaTiO₃平台，图4的无应力Ca系列只提供模型筛选依据。",
        "difference": "BCTZ 固溶体与 Pockels/Kerr 可调已公开，公式及一般电光效应均排除新颖性。限定假设是固定 Ca/应变、稀 Zr 与低于25 K 的平台、介电色散和相界联动。",
        "plan": [
          "先用一套生长路线制备 y=0 和两档低 Zr 同厚膜，锁定基底、氧气和几何。",
          "用 WDS 或 RBS核验阳离子比例，XRD RSM、AFM 和局部成分图确认相纯、松弛与分相。",
          "在同电极和波长下同步测低温介电、SHG、Pockels 与漏电，检查频率和温度依赖。"
        ],
        "controls": [
          "无Zr 的 Ba₀.₇₇Ca₀.₂₃TiO₃",
          "既有压缩 BaTiO₃ 参比",
          "已知 BCTZ 配方的室温结构作工艺对照，不把高Zr端元外推为低温同相"
        ],
        "falsifiers": [
          "若色散、漏电或畴变化即可重现平台差异，暂停均匀软化解释。",
          "无可验证 Zr 实际成分或出现竞争相时停止拟合物性。"
        ],
        "feasibility": "可先用已有氧化物薄膜平台完成成分和低温介电筛查，样品通过后再做低温电光。",
        "risks": "Zr 可诱发局域随机场与相共存，压缩失配、氧缺位和畴分布可能比稀掺更强。",
        "nextStep": "先确认 y=0 薄膜在目标温区保持可测的相纯度和线性电光响应。",
        "queries": [
          "2026-11-09 BCTZ cryogenic Pockels quantum saturation Zr Ba0.77Ca0.23TiO3",
          "2026-11-09 barium calcium zirconate titanate Pockels low temperature patent thesis"
        ],
        "remainingChecks": [
          "待查特定低Zr/固定Ca成分、制备专利权利要求与低于25K数据；正式AM稿和专利号待核。"
        ],
        "priorArt": [
          {
            "url": "https://doi.org/10.1002/adma.75543",
            "title": "Quantum Saturation of the Electro‐Optic Effect",
            "overlap": "有应变 BaTiO₃ 量子饱和，提出 Ca 系列模型。",
            "access": "早期公开正文、Methods和随稿补充已读"
          },
          {
            "url": "https://doi.org/10.1021/acsami.3c06499",
            "title": "Lead-Free Perovskite Thin Films with Tailored Pockels-Kerr Effects for Photonics",
            "overlap": "BCTZ薄膜及成分相关线性、非线性电光已有实验。",
            "access": "机构公开全文入口、论文主要结果已核；完整低温范围待核"
          },
          {
            "url": "https://doi.org/10.1103/PhysRevLett.103.257602",
            "title": "Large Piezoelectric Effect in Pb-Free Ceramics",
            "overlap": "BZT–BCT 陶瓷和高压电响应已知。",
            "access": "机构公开稿及摘要结果核对"
          },
          {
            "url": "https://patents.justia.com/patent/20220107518",
            "title": "US20220107518",
            "overlap": "稳定四方 BaTiO₃ 与低温电光相关。",
            "access": "公开专利页，权利要求待比较"
          },
          {
            "url": "https://www.research-collection.ethz.ch/items/75dfa25f-fe8d-40d8-bfde-664ab2e1769a",
            "title": "Integrated cavity electro-optics with thin-film barium titanate",
            "overlap": "低温薄膜钛酸钡电光学位研究。",
            "access": "机构仓储题录与摘要"
          }
        ],
        "paperIndex": 1
      }
    ],
    "rejected": [
      {
        "title": "一般 BCTZ 薄膜的 Pockels/Kerr 调控",
        "url": "https://doi.org/10.1021/acsami.3c06499",
        "reason": "已有直接研究。"
      }
    ]
  },
  {
    "date": "2026-11-07",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-09",
    "scope": "ABAB 四层单侧 WSe₂/MoSe₂ 的层选择性扰动实验，待查新。",
    "limitations": [
      "候选未合成、未计算、未测量。公开查新范围有限。"
    ],
    "ideas": [
      {
        "id": "abab-four-layer-tmd-asymmetric-screening",
        "kind": "material",
        "status": "needs-review",
        "title": "在 ABAB 四层石墨烯一侧引入 WSe₂ 或 MoSe₂，拆分朗道级的屏蔽与近邻效应",
        "material": "石墨/hBN/[WSe₂ 或 MoSe₂]/ABAB-4LG/hBN/石墨，另做有一至二层 hBN 间隔的结构",
        "evidenceLevel": "母体先行正文及 SI 已读；候选未制备、未计算、未测量",
        "question": "同一位移场和载流子密度下，改变单侧硒化物会只影响有较大邻侧层权重的交叉，还是把所有锯齿近似一起平移？",
        "prediction": "若层选择性屏蔽主导，校正零位移场后交换接触面应反转若干交叉的偏移方向，加入薄 hBN 间隔时仍可留下电容异常。若差异主要来自杂化或近邻自旋轨道耦合，直接接触的变化应较突出，间隔引入后衰减。若相邻器件在匹配电子温度和展宽后无法重复差异，当前假设受否定。",
        "basis": "事实来自母体图3、4和S16。层权重会随D在B2/A3等分量之间改换，输运锯齿随磁场和温度变化。Mo和W为同族，在MoSe₂/WSe₂的名义配位下保持二硒化物骨架和价电子计数作对照，4d与5d能级、自旋轨道耦合和带边位置都会变，因此不能直接把测得差异归给重元素。这里不替换石墨烯碳位，无须假设碳晶格内电荷补偿。近邻材料的载流子和介电响应须分别量化。",
        "difference": "WSe₂/ABAB四层已有异常霍尔研究。此次问题仅限定为同片、Mo/W可换、间隔和接触面对调的半整数填充与分栅电容检验。多层数和ABCA的理论比较已由母体SI讨论。",
        "plan": [
          "同片分成相邻Hall bar，固定接触和退火，比较WSe₂、MoSe₂与hBN-only。",
          "用AFM、Raman和低场朗道扇核实厚度、堆垛和均匀性，独立标定双栅电容。",
          "在8–12 T及约20 mK附近同步记录电荷响应与输运，拟合固定填充上的交叉位置、半整数激活标度和展宽。"
        ],
        "controls": [
          "空白hBN界面和交换近邻材料所在侧",
          "相同材料加一至二层hBN间隔",
          "同片匹配迁移率、接触电阻、光刻流程、电子温度和磁场极性",
          "石墨栅厚度匹配，以栅态密度振荡作为竞争解释。"
        ],
        "falsifiers": [
          "镜像器件位移场校准后未重现选择性交叉偏移。",
          "若界面短路、堆垛改变或展宽大于目标偏移，停止解释物性。"
        ],
        "feasibility": "干法转移、低频双栅电容和稀释制冷磁输运可执行。先在高于最终测量温度完成电容与漏电标定，再申请稀释制冷时间。",
        "risks": "扭角或摩尔超晶格、氧化与界面气泡、带边电荷转移和hBN厚度误差都可能改变费米面。材料配对只能形成受控比较。",
        "nextStep": "先做 hBN-only 与同片一侧 WSe₂ 两个器件，确认可复现锯齿后再加 MoSe₂、间隔和反向结构。",
        "queries": [
          "2026-11-09 Bernal tetralayer graphene + WSe2/MoSe2 + fractional quantum Hall / oscillatory charge squeezing",
          "2026-11-09 graphene/TMD hBN spacer dielectric screening + patent/thesis"
        ],
        "remainingChecks": [
          "需逐页查阅精确四层 WSe₂/MoSe₂ 叠层与分数量子霍尔的学位、专利权利要求和未索引预印本。",
          "补测电容前无法判断带边电荷转移、堆垛和结构稳定。"
        ],
        "priorArt": [
          {
            "url": "https://doi.org/10.1038/s41467-026-79149-6",
            "title": "Fractional quantum Hall states and oscillatory Landau charge squeezing in Bernal tetralayer graphene",
            "overlap": "已测母体输运，SI 已算其他层数和 ABCA。",
            "access": "正文及SI实际读"
          },
          {
            "url": "https://doi.org/10.1103/PhysRevB.99.245402",
            "title": "Graphene on transition-metal dichalcogenides",
            "overlap": "已有石墨烯/TMD近邻自旋轨道机制。",
            "access": "索引及出版摘要线索"
          },
          {
            "url": "https://patents.google.com/patent/WO2024158401A2/en",
            "title": "WO2024158401A2",
            "overlap": "超洁净石墨烯/TMD堆叠工艺。",
            "access": "专利公开条目，权利要求待逐项比较"
          },
          {
            "url": "https://etheses.whiterose.ac.uk/33532/1/Veneri_205052612_Thesis.pdf",
            "title": "Veneri 石墨烯/WSe₂ 电荷与自旋输运学位论文",
            "overlap": "近邻输运，结构有重叠。",
            "access": "学位全文入口已定位，未逐章阅读"
          },
          {
            "url": "https://doi.org/10.1088/1674-1056/adb411",
            "title": "WSe₂/ABAB 四层石墨烯的栅控异常霍尔研究",
            "overlap": "已有组合，物性和对照不同。",
            "access": "期刊题录与摘要核对"
          }
        ],
        "paperIndex": 1
      }
    ],
    "rejected": [
      {
        "title": "WSe₂/ABAB 四层组合本身",
        "url": "https://doi.org/10.1088/1674-1056/adb411",
        "reason": "已有实验，保留界面反向、间隔和分栅电容的新测量目标。"
      }
    ]
  },
  {
    "date": "2026-11-06",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-06",
    "scope": "两项具体物理假设：ZnCoP₂O₇非磁位低Mg固溶，用占位核验区分几何与链缺陷；(Ga,Fe)Sb中固定Fe、少量Bi替Sb，分离磁近邻、无序与界面结构。两项均待进一步查新。",
    "limitations": [
      "均未合成、未计算、未测量；标needs-review，新颖性、稳定性和可合成性未证。",
      "已知端元、普通Bi掺GaSb与既有配方不当新材料；本期候选的差异及否定条件按条列。",
      "限定论文/预印本、专利与学位线索；未穷尽结构库及专利权利要求。"
    ],
    "ideas": [
      {
        "id": "znmg-cobalt-pyrophosphate-site-selectivity",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 22,
        "title": "(Zn₁₋ₓMgₓ)CoP₂O₇：用非磁位替换与占位实测区分几何压力和随机链缺陷",
        "material": "名义候选(Zn₁₋ₓMgₓ)CoP₂O₇低x固溶；意图Mg²⁺进入Zn²⁺非磁位，真实位点偏好未知。MgCoP₂O₇端元早已有论文/专利，绝非预测新发现该化合物。",
        "evidenceLevel": "本期ZnCoP₂O₇正式21页正文Methods、表I/II、图1–12与关键渲染图实际已读；候选未合成、未计算、未测量。",
        "question": "保持Co磁离子名义数不变时，非磁位配位偏好能否改变链间几何与Zn/Co反位倾向？持续动态能否在位点有序度提高时仍存在？",
        "prediction": "条件性预测：只有Mg确实主要占Zn位且骨架仍为母相时，低替换量可作为改变非磁隔离多面体几何的参数。若反位减少而低温动态平台与无序温区仍保留，更支持本征低维/挫折；若动态强度主要跟Co误占/链断裂而非平均晶格变化走，支持无序驱动态。不能预言必然提高或降低J、Tc或磁序温度；若Mg优先进Co位，原非磁位化学压力假说即被否定。",
        "basis": "文献事实：母文显示Co八面体磁链、Zn隔离单元，XRD不能排除反位；既有2016母体论文强调Zn为畸变方锥、Co为八面体。物理类比：Zn²⁺为d10、Mg²⁺无d磁矩，等价替换不要求额外载流子补偿，且Mg比Cd更值得优先考虑因为不新增重元素SOC和明显大离子差；但必须比较相同配位半径，不能把Mg八面体半径直接与Zn五配位半径作化学压定量。本站假说：配位偏好比仅名义半径更能检验缺陷来源。未知：Mg实际占位、固溶范围、竞争磷酸盐和反位能量。",
        "difference": "排除“MgCoP₂O₇是新材料”和普通Mg-Co焦磷酸盐制备。保留限定的低Mg非磁位固溶、退火控制和实测反位共同解释毫开尔文动态的因果设计；是否已有等价低温磁性系列尚未确认。",
        "feasibility": "先计算或查已有晶体结构的位点能偏好，未做DFT不能报能差。实验先少量粉末筛选：母相、数个低名义x、MgCoP₂O₇已知端元参比；不强迫端元同构。常规Rigaku XRD可查主相及晶格趋势，但区分Zn/Co/Mg占位需联合中子/共振衍射与ICP/WDS，低温先PPMS再合作稀释/μSR。",
        "risks": "Mg可能偏好Co八面体而直接磁稀释，或促使P₂O₇骨架相变；低名义x不保证单相，Zn挥发/磷损失改变计量，退火也会共变晶粒和缺陷。",
        "nextStep": "先核母/端元CIF及Mg位点能与相图，再补查固溶磁性/学位专利；现阶段仅待查新假说，不建议直接按未知配方投入大批次单晶。",
        "plan": [
          "先由已有母相和MgCoP₂O₇结构核位点配位，检查是否允许连续低x；比较Zn位与Co位替换，保持电中性。",
          "母相及低x系列用同一温程与至少两个退火条件，小批量实测成分与相含量，不报最优x。",
          "将占位、晶格和低温动态分别作横坐标，比较热容/交流磁化率/μSR；若无法分辨占位，不作化学压力因果结论。"
        ],
        "controls": [
          "未替换ZnCoP₂O₇母相",
          "已知MgCoP₂O₇端元但不假设同相",
          "匹配实际Co含量的直接磁稀释参比",
          "同名义组成不同退火的反位度参比"
        ],
        "falsifiers": [
          "Mg主要占Co位或出现竞争相则停止非磁位替换路线。",
          "若提高占位有序度后动态消失并出现磁序，降低本征自旋液体解释。",
          "若所有变化可由Co实际损失解释，不宣称独立化学压力调控。"
        ],
        "queries": [
          "2026-11-06: \"ZnCoP2O7\" \"Mg\"",
          "2026-11-06: \"Zn1-xMgxCoP2O7\" OR \"MgCoP2O7\" magnetism",
          "2026-11-06: \"zinc cobalt pyrophosphate\" magnesium substitution thesis patent",
          "2026-11-06: \"ZnCoP2O7\" magnesium substitution",
          "2026-11-06: \"MgCoP2O7\" crystal structure",
          "2026-11-06: \"ZnCoP2O7\" thesis"
        ],
        "remainingChecks": [
          "限定网页检索已见MgCoP₂O₇端元和封接专利，但未完整检查Zn-Mg-Co-P-O固溶相图及低温磁性；不能断言新颖。",
          "学位检索未获得直接全文，专利只核公开段落未逐项读全家族权利要求。",
          "尚未确认非磁Zn位占Mg的配位化学可行性，五/六配位半径不可混比。"
        ],
        "priorArt": [
          {
            "title": "Frustration-driven spin liquid ground state in the Jeff=1/2 zigzag chain antiferromagnet ZnCoP2O7",
            "url": "https://doi.org/10.1103/1b15-5ldr",
            "overlap": "母文已指出反位和无序解释不能排除，不能把普通提高质量包装首创。",
            "access": "本期正式正文Methods与关键图实际精读"
          },
          {
            "title": "Magnetic and thermodynamic properties and magneto-structural correlation of the diphosphate ZnCoP2O7",
            "url": "https://doi.org/10.1080/15421406.2015.1137126",
            "overlap": "2016母体结构与低维反铁磁已有；Zn方锥/Co八面体事实。",
            "access": "出版社公开摘要，未计本期精读"
          },
          {
            "title": "Bivalent pyrophosphates as high-performance phosphate-based corrosion inhibitors",
            "url": "https://doi.org/10.1016/j.jece.2026.122323",
            "overlap": "MgCoP₂O₇已合成且有结构表征，不是本站预测的新化合物；催化/腐蚀数据不能推断低温磁态。",
            "access": "出版社公开摘要与结构段落检索结果；未读完整全文"
          },
          {
            "title": "EP0536591A1 Sealing material and method",
            "url": "https://patents.google.com/patent/EP0536591A1/en",
            "overlap": "1993封接材料已使用MgCoP₂O₇，端元存在和一般制备方向排除。",
            "access": "公开专利检索段落，未完整权利要求查新"
          }
        ]
      },
      {
        "id": "gafesbbi-anion-alloy-proximity-control",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 16,
        "title": "Al/InAs/Ga₁₋ₓFeₓSb₁₋ᵧBiᵧ：固定Fe、稀量Bi替Sb能否改变交换近邻与散射的竞争？",
        "material": "候选为Al/盖层/InAs/Ga₁₋ₓFeₓSb₁₋ᵧBiᵧ外延堆垛；Fe占Ga位、Bi拟占Sb位，x固定母体实际14.6%附近，y为待筛低含量系列，不设最优值。",
        "evidenceLevel": "母体正式主文Results/Methods/图1–5及SI实际读；GaSbBi最近邻仅核机构/出版社公开摘要、样品段和学位检索线索。候选未合成、未DFT、未测量。",
        "question": "在不把提高Fe浓度重复当新课题的前提下，能否用同族阴离子替位改变价带/波函数渗透与SOC，使InAs磁近邻的变化独立于铁磁层总磁矩？",
        "prediction": "条件性假说：若Bi可真正替入Sb位、保留低温闪锌矿单相与相近界面粗糙度，则阴离子p态重构可能改变InAs波函数穿透和Rashba/交换竞争；以独立测得的密度、磁化和散射匹配后，正常态自旋劈裂或非互易响应仍可能随y系统改变。若差别完全由迁移率下降、漏电或杂相解释，或仅总磁矩变化而匹配后消失，则否定独立阴离子能带设计的简单版本。不能预言Tc必升、二极管效率必增或必有π结。",
        "basis": "文献事实：母体14.6%Fe样品Tc约25K，超流受密度控制，直接栅控交换未证实；GaSbBi本身早已生长，低温MBE与Sb/Ga通量决定Bi并入和液滴。物理类比：Sb/Bi同族等价电子数，拟在同一阴离子位作近等价替换，Bi更重的p轨道可改变SOC、杂化和局域键，但形式价−3仅是III-V价电子记账，不能视作实测离子价态；Fe可能混合价也不能先定。本站假说：固定磁性阳离子，用阴离子小比例改变近邻能带耦合。未知：Fe/Bi共掺位点、并入窗口、互溶与交换变化方向。",
        "difference": "排除单独GaSbBi、单独提高Fe浓度、普通栅压调密度、BiSb/GaFeSb外加拓扑层。候选差别是在同一磁性层内部作Sb位稀Bi合金化，配套无Fe/有Fe与等密度参比，将磁性、SOC和散射拆开；尚未确认无等价工作。",
        "feasibility": "先做未覆Al的GaSbBi、GaFeSbBi见证薄膜和能带/成分定量，只有仍为单相且低温电阻满足绝缘下层条件才接InAs、盖层和Al。Bi可能改变价带顶与type-III对齐，但方向和大小需实测或有收敛检验的计算；不能借用GaAsBi的meV/%数字。需要有Bi源的低温MBE和成分/磁性/低温输运合作；用户普通XRD可筛外延峰和杂相，不能证明Bi位点或微量Fe团簇。",
        "risks": "Bi液滴、Fe富集或Fe–Bi/Sb竞争相、粗糙度和界面互扩散、能带改变导致下层导电分流、载流子补偿与局域应变共变；仅按原子半径断言晶格膨胀尤其不可靠，已有GaSbBi/InSbBi机构报告观察到晶格收缩。",
        "nextStep": "暂不建议直接做完整Josephson器件。先补查四元GaFeSbBi同义组成及专利/学位，并确定母体盖层19%/81%In矛盾；见证薄膜合格后才讨论磁近邻输运。",
        "plan": [
          "固定实测Fe含量，构造y=0和多个低Bi筛选点；另做同y无Fe GaSbBi、原始GaFeSb及不接Al参比。所有含量以实测而非源通量代替，不把系列端元视作已稳定材料。",
          "RHEED/高分辨XRD/RSM、AFM、STEM-EDS/EELS、SIMS/RBS互核Bi/Fe分布，必要时XAS查占位/价态。检查第二相、液滴、残余导电和界面粗糙度。",
          "先测Hall/SdH与MCD/SQUID，利用双栅或匹配器件把实际密度与电场变化分开，再按母文磁历史协议测Al近邻超流、MAR和非互易绝对电流；需相位敏感测量才能判断π结。"
        ],
        "controls": [
          "固定Fe实测值和低温热历史的无Bi母体",
          "相同Bi含量无Fe的GaSbBi，用于分离普通SOC/缺陷效应",
          "实际载流子密度、迁移率、磁化及粗糙度匹配",
          "相同Al厚度/结几何与正反磁历史/电流"
        ],
        "falsifiers": [
          "Bi未占Sb位、出现不可控液滴/第二相或强导电分流，停止候选器件制备。",
          "密度/迁移率/磁化匹配后近邻差别消失，不再宣称独立阴离子调控。",
          "只有拟合参数变化而无独立自旋/结构证据，不得宣布新相、三重态或π结。"
        ],
        "queries": [
          "2026-11-06: \"(Ga,Fe)\" \"Sb\" \"Bi\" semiconductor",
          "2026-11-06: \"GaFeSbBi\" OR \"Ga(Fe)SbBi\" OR \"GaFeSb\" \"bismuth\"",
          "2026-11-06: GaSbBi molecular beam epitaxy bismuth incorporation spin orbit",
          "2026-11-06: GaFeSbBi patent OR thesis; \"GaSbBi\" patent thesis",
          "2026-11-06: site:patents.google.com \"GaSbBi\" \"ferromagnetic\"; site:arxiv.org \"GaFeSbBi\"; \"GaSbBi\" \"Fe\" thesis"
        ],
        "remainingChecks": [
          "普通网络全文检索实际访问仅限定公开搜索结果、机构摘要和出版社样品段；没有穷尽专利全文权利要求、所有学位正文或化学数据库同义组成。",
          "定向检索GaFeSbBi/arxiv及GaSbBi ferromagnetic/patent未返回明确同组成磁性异质结论文或专利，但有GaSbBi学位及研究线索；搜索索引覆盖有限，不代表不存在。候选保持needs-review，不宣称首创。",
          "必须核验Fe/Bi共同并入窗口、局域占位与相稳定性；GaSbBi存在不保证GaFeSbBi及其Al异质结可合成。"
        ],
        "priorArt": [
          {
            "title": "Interplay of superconductivity and ferromagnetism in ferromagnetic-semiconductor-based Josephson junctions",
            "url": "https://doi.org/10.1038/s43246-026-01393-6",
            "overlap": "母体已实现栅控超流；提高Fe和不同结长已是作者未来工作，排除为新设想。",
            "access": "正式主文Methods/图和真实SI实际读"
          },
          {
            "title": "Bismuth incorporation and lattice contraction in GaSbBi and InSbBi",
            "url": "https://research.chalmers.se/publication/149579",
            "overlap": "同族大原子并入不保证晶格膨胀；GaSbBi本身非新材料。",
            "access": "机构公开摘要已核，未精读全文"
          },
          {
            "title": "Influence of the Bismuth Content on the Optical Properties and Photoluminescence Decay Time in GaSbBi Films",
            "url": "https://doi.org/10.1021/acsomega.3c05046",
            "overlap": "已有GaSbBi低温MBE和组分研究；其生长窗口不能直接搬给Fe共掺。",
            "access": "出版社公开样品段/机构公开稿检索摘录"
          },
          {
            "title": "Epitaxial phases of high Bi content GaSbBi alloys, included in Joonas Hilska thesis",
            "url": "https://trepo.tuni.fi/bitstream/10024/161690/2/978-952-03-3703-2.pdf",
            "overlap": "高Bi外延相与Sb/Ga通量对质量的影响已有论文和学位，必须排除一般GaSbBi生长创新说法。",
            "access": "机构学位检索线索与内含论文摘要，未逐页读完整学位"
          },
          {
            "title": "Giant gate-controlled odd-parity magnetoresistance in one-dimensional channels with a magnetic proximity effect",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9646711/",
            "overlap": "无Bi的磁近邻边缘通道、表面钉扎和Rashba效应已有；一般边缘测量不是新方向。",
            "access": "PMC公开Methods段核验，未计本期新增/精读"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "MgCoP₂O₇作为全新端元",
        "url": "https://patents.google.com/patent/EP0536591A1/en",
        "reason": "已检到端元制备与专利；保留的是低浓度位点—无序—低温动力学检验。"
      }
    ]
  },
  {
    "date": "2026-11-05",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-05",
    "scope": "本期实际阅读母体支持的两项材料/结构假说：STO氧同位素与位错芯热阻、PZT侧向边界化学梯度与PTO/STO涡旋奇偶。均未合成或新计算，既有同位素降热导和PZT涡旋不能包装为本站新发现。",
    "limitations": [
      "所有候选标needs-review，查新尚不足以确认新颖性、稳定性或可合成性。",
      "组成点仅是筛选设计，不是最佳掺杂；没有运行DFT、声子或新物性实验。",
      "专利权利要求、全部学位及结构数据库未穷尽，查询范围和未知逐项列明。"
    ],
    "ideas": [
      {
        "id": "pzt-lateral-boundary-chemistry-vortex-parity",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 1,
        "title": "Pb(Ti₁₋ₓZrₓ)O₃/STO受限条带：用等平均Zr含量的左右边界化学不对称检验涡旋奇偶选择",
        "material": "具体结构候选为PTO主体、两侧低比例Zr替Ti的PZT边界窄区/STO；比较左右对称和单侧梯度，PZT本身是已知材料，新颖性仅待核结构设计。",
        "evidenceLevel": "本期PTO/STO主文Methods、图1–5和真实SI已读；候选未合成、未计算、未测量。",
        "question": "偶数涡旋偏好在多大程度上依赖左右边界等价？若平均组成与几何不变、只改变边缘局域极化刚度，能否从成对约束走向稳定奇数/缺陷态，或改变恢复阈值？",
        "prediction": "条件性假说：若低Zr同价替Ti能够在保留外延和铁电性的同时改变边缘局部Landau/梯度/弹性代价，则单侧梯度可能使两端钉扎不等价，让偶数偏好弱化，出现相对均匀参比更稳定的奇数或非对称混合态；左右镜像梯度应给镜像空间响应。若仅整体涡旋消失、或所有结果只随平均应变变化，则否定“独立边界化学调控奇偶”的简单版本。不能保证奇数稳态存在。",
        "basis": "文献事实：本篇自由能对比显示特定边界下偶数优于邻近奇数，边缘在偏压下更稳定，间隔层会改变上下层混合态。最近邻事实：PZT极化涡旋和纳米点拓扑已知，PZT代替PTO不是本站新材料。物理类比：Ti与Zr同族、常用B位4+，在同八面体配位下Zr通常尺寸更大、4d成键不同，既可改变局部应变也可改变极化能景观；不靠SOC增强作解释。本站假说：用空间分布而非仅平均含量，检验左右边界能量差。未知：Zr位点/扩散、可保留的侧向梯度、畴稳定性及真实参数；未实施DFT或声子计算。",
        "difference": "排除一般PZT涡旋、PZT纳米点、机械载荷切换和单纯变宽度。具体差别为在有限PTO/STO条带边缘置入同价B位化学梯度，固定平均Zr含量、厚度与加工损伤，比较对称/单侧/镜像三种边界对奇偶能量与撤场恢复的作用。尚未确认无等价文献/专利，不作为已证新课题。",
        "feasibility": "先做相场灵敏度研究，使用有出处的PZT局部参数范围与实际应变约束，不把任意修改系数当真实新材料。只有预测在合理参数范围稳健且制备可行才尝试PLD/纳米加工合作；纳米侧向Zr梯度比均匀掺杂困难，可能需掩膜沉积和受控扩散，当前未验证。用户常规XRD可主相初筛，但不能分辨侧边数nm占位，需要原子STEM-EDS/EELS与极化图。",
        "risks": "Zr梯度会与应变、氧空位和边缘非晶层共变；制程可能改变有效L或形成竞争相，PZT扩散可能抹去梯度；相场参数转移与电极屏蔽不确定。Pb/Zr/Ti实测和损伤匹配失败时不可作单因果解释。",
        "nextStep": "先补查PZT/STO侧向组成梯度及奇偶涡旋相关文献/专利权利要求，再用母文边界条件做参数灵敏度与镜像对照，暂不直接投入制样。",
        "plan": [
          "固定母文PTO厚度、STO间隔和外延应变，构造均匀平均Zr、左右对称边界富Zr、单侧梯度及其镜像；低比例只是筛选变量，不设最佳x。",
          "先用合理有出处参数比较奇偶态自由能、多随机初态和扰动稳定性，区分真正稳态和长寿命亚稳；不以某一次松弛结果定相。",
          "实验可行时先用STEM成分图核实际Zr位点梯度与Pb/O缺陷，再盲法极化涡旋计数和低剂量偏压撤场循环；同步保存原始图和处理参数。"
        ],
        "controls": [
          "相同平均Zr且均匀分布的PZT参比",
          "左右镜像梯度与左右对称边界",
          "相同有效宽度/厚度、氧处理和FIB剂量",
          "纯PTO/STO与无偏压束照参比"
        ],
        "falsifiers": [
          "若梯度无法保持、出现相分离/明显不同损伤，则暂停候选。",
          "若匹配实际应变与L后差别消失，则否定独立边界化学机制。",
          "若所有合理参数下都只稳偶数或整体失去涡旋，不得把数值噪声当奇数新态。"
        ],
        "queries": [
          "2026-11-05: PbTiO3 Zr vortex edge",
          "2026-11-05: ferroelectric vortex odd confinement",
          "2026-11-05: PZT SrTiO3 vortex patent thesis"
        ],
        "remainingChecks": [
          "已查普通PZT涡旋、纳米点、机械调控与专利/学位线索，未覆盖所有侧向graded-composition/PZT-STO edge asymmetry同义词。",
          "专利CN110473873B摘要明确已知PZT阵列制备，未逐项读全家族权利要求；必须查空间组成梯度是否覆盖。",
          "UCL学位仅核公开摘要/图注线索，未逐页读完整学位。",
          "需核Zr梯度的可合成性、局域参数与溶解/扩散，不以PZT已知就保证该纳米结构可做。"
        ],
        "priorArt": [
          {
            "title": "Quantized even number of vortices in a confined PTO/STO ferroelectric heterostructure with edge pinning effect",
            "url": "https://doi.org/10.1038/s41467-026-79270-6",
            "overlap": "有限边界、偶数偏好和钉扎已由母文研究，不能包装为新设想。",
            "access": "本轮主文Methods/图与部分SI实际精读"
          },
          {
            "title": "Atomic imaging of mechanically induced topological transition of ferroelectric vortices",
            "url": "https://www.nature.com/articles/s41467-020-15616-y",
            "overlap": "PZT/PTO-STO等极化涡旋和外力控制已有，普通机械切换不是新方向。",
            "access": "出版社公开检索摘要与引言线索，未计本期精读"
          },
          {
            "title": "Preparation method of ordered ferroelectric topological domain structure array",
            "url": "https://patents.google.com/patent/CN110473873B/en",
            "overlap": "SRO/STO上PLD-PZT拓扑阵列已有专利，材料和一般阵列制备均非首创。",
            "access": "公开专利摘要/步骤线索，未核完整家族权利要求"
          },
          {
            "title": "PbTiO3 Ultrathin Films, Chapman thesis",
            "url": "https://discovery.ucl.ac.uk/10056036/11/Chapman_10056036_thesis.pdf",
            "overlap": "学位讨论PTO/PZT涡旋、薄膜应变和边界，需查是否已有等价侧向梯度。",
            "access": "UCL机构公开检索摘录与图注，未完整精读"
          }
        ]
      },
      {
        "id": "sto-isotope-dislocation-thermal-contrast",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 6,
        "parentDoi": "10.1002/adma.75575",
        "title": "SrTi(¹⁶O₁₋ᵧ¹⁸Oᵧ)₃低角晶界：同位素质量无序是否非加性地改变位错芯与体相的热阻反差？",
        "material": "SrTi(¹⁶O₁₋ᵧ¹⁸Oᵧ)₃低角度双晶系列；氧子晶格同位素替换，实际氧空位及Ti价态须保持并测定；不是新化合物的合成宣称",
        "evidenceLevel": "母体AM正式摘要已读；对应arXiv:2605.19496v1主文、Methods、图1–3和内附SI/S1–S6已实际读。终稿与旧稿界面热导数值不同，不能将旧稿参数称终稿。候选未合成、未计算、未测量，稳定性及新颖性未确认。",
        "question": "在位错间距、晶界角、Ti价态和氧空位相当时，改变氧质量能否使位错芯局域振动与体相模式的耦合变化，导致界面热导的变化不能仅用体相热导下降解释？",
        "prediction": "条件性假说：若位错芯局域化模式和体相传播模式的氧参与程度不同，同位素替换会以不同程度移动和展宽其频谱，可能改变跨芯耦合及相对热阻。可证伪量是相同几何下的界面热阻与体相热导组合，而不是仅观察样品总热导下降。若所有变化都可由实测体相热导及几何解释，否定位错芯特异的非加性机制。方向可能增强也可能减弱，需先取得模式本征矢/频谱；不凭质量平方根直接断言全部模式同幅红移，不预测最佳y或精确热导。",
        "basis": "文献事实：母体用振动EELS和温度剖面区分位错芯/芯间区，表明边界并非均匀热阻面；但正式摘要与旧稿的定量反演有显著修订。物理类比：¹⁶O/¹⁸O不改变氧的核电荷及名义氧化态，相比Sr/Ca或Ti/Zr替换更有利于隔离质量与键合/电荷因素；同位素仍可经零点运动、软模和退火历史间接改结构，不能称完全无结构影响。本站假说：位错重构使氧相关局域谱与体相谱的质量敏感度不同，因而存在可辨认的界面与体相响应差别。未知：真实同位素在位错芯的分布、交换动力学、缺陷演化、模式局域化和相干/非相干权重。",
        "difference": "简单用氧同位素无序降低SrTiO₃热导已有J.Phys.Chem.Lett.直接论文，明确排除为新方向。氧示踪扩散与位错/晶界空间电荷关系也已有论文和学位研究。候选的限定差别是匹配价态/缺氧条件的低角度晶界上，对芯区与体相热阻反差和频谱耦合做联合定量检验；本次未完成全引文及专利权利要求核对，只能标待查新。",
        "feasibility": "需要同位素气体交换、低角STO双晶、同位素深度分析、热输运和振动EELS合作，不能假定用户现有设备全部具备。Rigaku UltimaIV可辅助结构和杂相检查，不能直接判定氧同位素比例、纳米芯温度或氧空位分布。先用较少样品验证交换与缺氧控制；具体温度时间必须据原始工艺及设备重新设计，不能套用常规退火。",
        "risks": "同位素气体昂贵，退火可能引入还原、Ti³⁺、氧空位、芯重构及空间电荷；有文献表明位错可阻碍而非总是加速氧示踪扩散，均匀交换不能预设。EELS温度反演、参考热导、厚度和束流损伤会带来系统误差。低温软模或铁电关联也会改变热导，须区分质量无序与新相转变；不给出未经计算的稳定性或性能数值。",
        "nextStep": "先补读终稿Methods/SI及同位素热导既有论文，确认未有等价芯区研究；随后以¹⁶O与部分¹⁸O匹配退火双晶/无晶界对照验证同位素深度和Ti价态。交换不均或缺陷不可匹配时暂停纳米热导归因。",
        "plan": [
          "查新关：检索化学式变体、oxygen isotope disorder、low-angle grain boundary、dislocation core、thermal boundary conductance，并追直接热导论文引用、专利与学位论文。",
          "材料关：同批STO双晶与无晶界参比，分别同条件¹⁶O退火和部分¹⁸O交换；ToF-SIMS等测实际y及深度，结构、厚度、位错间距和价态独立核验。",
          "物性关：先测体相/无界面热导及振动谱，再比较匹配几何的界面温度降；分析误差传播，不仅比较未经归一化总热阻。",
          "机制关：如可计算，显式同位素质量排布与相同原子结构下比较模式参与率及界面透射，另做结构/缺氧敏感性；这些计算尚未运行。"
        ],
        "controls": [
          "同热历史¹⁶O样品与部分¹⁸O系列，实际y由分析确定而非以气体配比代替",
          "相同组成的无晶界参比，以分离体相质量无序散射",
          "晶界角、芯间距、厚度、氧空位和Ti³⁺水平匹配的重复批次",
          "温度依赖振动谱和热导，检查软模/相变与简单质量散射的替代解释"
        ],
        "falsifiers": [
          "同位素在界面/体内分布或缺氧水平不可匹配，停止芯特异机制归因",
          "归一化后界面反差无超出误差的变化，否定当前可测非加性版本",
          "差别仅随Ti³⁺或晶界重构而变，转为缺陷效应而非质量效应解释",
          "发现等价同位素晶界芯热输运直接工作，则移入已有路线并重新设计差别"
        ],
        "queries": [
          "2026-11-05: \"SrTiO3\" \"oxygen isotope\" \"dislocation\" thermal",
          "2026-11-05: \"SrTi18O3\" \"grain boundary\" phonon",
          "2026-11-05: \"SrTiO3\" \"isotope\" thesis thermal conductivity",
          "2026-11-05: site:patents.google.com \"strontium titanate\" \"oxygen isotope\""
        ],
        "remainingChecks": [
          "尚未全文读直接同位素热导论文与相关学位论文，未验证全部引文和专利家族/权利要求",
          "原母体正式Methods/SI未得，定量数据须与VOR核对；当前位错物理依据来自明确标注的早期公开稿",
          "未验证实验平台同位素交换、EELS合作条件和空间分辨率；不承诺可合成、可分辨或性能提升"
        ],
        "priorArt": [
          {
            "title": "Nanoscale Thermal Imaging of Dislocation-Mediated Heat Transport",
            "url": "https://doi.org/10.1002/adma.75575",
            "overlap": "位错芯/芯间纳米热输运母体，不能把直接分辨位错热阻本身称新方向",
            "access": "正式摘要，早期arXiv:2605.19496v1二十七页主文、方法、图及内附SI实际读；终稿全文未得"
          },
          {
            "title": "Suppressing Thermal Conductivity in SrTiO3 by Introducing Oxygen Isotope Disorder",
            "url": "https://pubs.acs.org/doi/10.1021/acs.jpclett.4c03034",
            "overlap": "已有氧同位素无序降低STO热导直接研究，排除简单同位素降热导为创新",
            "access": "出版社摘要已读，正文未精读"
          },
          {
            "title": "The blocking effect of surface dislocations on oxygen tracer diffusion in SrTiO3",
            "url": "https://pubs.rsc.org/en/content/articlelanding/2018/cp/c8cp02191k",
            "overlap": "位错与空间电荷可阻碍氧示踪扩散，提示交换不均的核心风险",
            "access": "出版社摘要已读，全文未精读"
          },
          {
            "title": "Sauerstofftransporteigenschaften von SrTiO3-basierten Materialien（学位论文线索）",
            "url": "https://publications.rwth-aachen.de/record/571463/files/571463.pdf",
            "overlap": "已有氧同位素交换与低角晶界扩散研究，不能把示踪交换本身称新路线",
            "access": "仓储检索片段及PDF线索，未全文读取；题名需进一步核定"
          },
          {
            "title": "专利检索：strontium titanate与oxygen isotope",
            "url": "https://patents.google.com/",
            "overlap": "定向检索未核出直接等价家族，不能据此宣称不存在",
            "access": "仅限定检索，未完成专利家族与权利要求审查"
          }
        ]
      }
    ],
    "rejected": []
  },
  {
    "date": "2026-11-04",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-04",
    "scope": "本期实际阅读母体支持的三项材料/结构假说：Nb-Ta位点替换、VN低碳阴离子替换、MXene C/N短程结构。均未合成或新计算；已有碳氮化物及专利不能包装成新材料。",
    "limitations": [
      "所有候选标needs-review，查新尚不足以确认新颖性、稳定性或可合成性。",
      "组成点仅是筛选设计，不是最佳掺杂；没有运行DFT、声子或新物性实验。",
      "专利权利要求、全部学位及结构数据库未穷尽，查询范围和未知逐项列明。"
    ],
    "ideas": [
      {
        "id": "srla-nb-ta-distortion-decoupling",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 4,
        "title": "SrLaCo(Nb₁₋ₓTaₓ)O₆：近等尺寸d⁰位替换能否分离键合与几何畸变？",
        "material": "SrLaCo(Nb₁₋ₓTaₓ)O₆候选固溶体；假定位于Nb位的Ta⁵⁺，实际位点/氧计量/固溶范围未确认",
        "evidenceLevel": "母体PRB正式正文、实验、图1–13/Table I及Appendix实际读；候选未合成、未测量、未计算。",
        "question": "保持Co²⁺和A位计量时，Nb⁵⁺/Ta⁵⁺近等尺寸替换能否让局域八面体规则化温度与真正空间群转变发生不同幅度的移动？",
        "prediction": "条件性预测：若Ta确实占Nb八面体位且保持B位有序、Co价态与氧含量，d⁰的Nb4d→Ta5d会改变氧杂化与力常数，而不会像异价掺杂那样必须引入载流子或氧补偿。因此局域Raman/键长交叉与系统消光相变不必同步移动；不预先断言温度升降方向或磁性增强。若所有变化只随体积和反位比例坍缩，则否定“独立键合调节”的当前版本。",
        "basis": "文献事实：母体局域畸变交叉与P2₁/n→I2/m消光变化是不同事件，氧坐标和β相关性需要额外约束。物理类比：同族Nb/Ta在同六配位五价条件下尺寸接近，均d⁰；不能用自由原子半径排序，也不能把Ta更重直接等同于声子纯质量缩放。本站假说：以近等尺寸替换优先扰动键共价性和晶格动力学，可检验单纯几何化学压力模型。未知：Ta位点偏好、实际价态、相竞争、互溶和反位形成；更强SOC位于d⁰离子也不保证新拓扑态。",
        "difference": "不是直接把已知母体重复温扫；具体设计为固定Co子晶格并匹配实际体积/氧量/有序度的Nb-Ta比较。2026-11-04定向化学式及tantalum/substitution/patent/thesis查询未得到可确认的直接候选研究，但专利家族、学位全文和所有化学式变体未检全，不能宣称新材料或首创。",
        "feasibility": "先小批母体与名义x=0.05/0.10筛选，比例仅为探索点；以母体固相热史为起点，不承诺相同程序即可形成Ta固溶体。用户Ultima IV可筛杂相和晶格，低含量Ta位点/Co价态及氧含量需WDS/ICP、XAS或化学分析合作；高温衍射/Raman须确认附件，现有3kW设备不等于母文SmartLab9kW条件。",
        "risks": "Ta富竞争相、Co/Nb/Ta反位、氧空位与价态变化可假冒键合效应；表面EDS不能独立确定氧计量。样品热史与颗粒尺寸必须匹配，不能将Rwp更低当同构证据。Ta重元素也会降低XRD对氧的相对灵敏度。",
        "nextStep": "先补检Ta端元和Nb/Ta系列学位、专利，再完成母体两批重复和低Ta相纯度/位点筛查；材料关未过不进入高成本高温图谱。",
        "plan": [
          "材料关：同批原料合成母体、低Ta系列和独立重复；核实际Nb/Ta、Co价态、氧量及主杂相。",
          "结构关：比较竞争空间群的辨识峰、超结构峰及参数相关性，不仅比较全谱残差。",
          "机制关：在可用高温附件下同时跟踪局域Raman、键长交叉与系统消光，保存升降温回线。",
          "尚未执行的计算：显式位点/反位结构的相竞争与振动计算，禁止以假设输入冒充稳定性结果。"
        ],
        "controls": [
          "母体两批与低Ta系列，匹配晶粒尺寸与热史",
          "若可合成的Ta端元作为边界；未合成前不得假定同构",
          "氧计量、Co价态、B位有序及实际体积匹配的对照"
        ],
        "falsifiers": [
          "Ta不进目标位或分相：停止固溶调控解释",
          "差异完全由氧缺失/Co价态变化解释：否定等价替换前提",
          "局域与平均相变在所有匹配变量下同步、无独立趋势：不支持当前解耦版本",
          "查得等价系列与目标判据已有：移入已有路线"
        ],
        "queries": [
          "2026-11-04: \"SrLaCoTaO6\"",
          "2026-11-04: \"SrLaCoNbO6\" tantalum substitution",
          "2026-11-04: \"SrLaCoNb\" \"Ta\"",
          "2026-11-04: \"SrLaCoNbO6\" patent thesis"
        ],
        "remainingChecks": [
          "本次定向公开网页与母体文章核对，不是全数据库穷尽查新",
          "专利权利要求/家族、学位正文和ICSD等结构数据库未完整访问",
          "端元稳定性、固溶限、实际位点与所有物性趋势尚待实验或计算"
        ],
        "priorArt": [
          {
            "title": "Disentangling octahedral distortion and symmetry breaking in the ordered double perovskite SrLaCoNbO6",
            "url": "https://doi.org/10.1103/54pd-ry7l",
            "overlap": "母体两种结构温度尺度与实验室XRD约束方法已知，本设想不能据此自称发现母体现象",
            "access": "正式18页正文、实验、Table I、图1–13和Appendix；独立SI未取得"
          },
          {
            "title": "母体作者公开预印本2609.37835",
            "url": "https://arxiv.org/abs/2609.37835",
            "overlap": "同题历史公开稿线索，不能将母体温变结构当今天首次结果",
            "access": "定向检索题名/版本线索；本轮精读以正式正文为准，未重新比较全部旧稿"
          }
        ]
      },
      {
        "id": "vn-carbonitride-orbital-texture-control",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 32,
        "title": "低碳置换VN能否在保持(111)织构时改变轨道流，而非只增加电阻？",
        "material": "V(N₁₋ᵧCᵧ)候选薄膜/[Co(0.35nm)/Pt(0.3nm)]₃；名义阴离子替换，真实C/N空位及C位点必须独立测定",
        "evidenceLevel": "母体AFM正式摘要及对应arXiv:2601.01115v1正文/方法/图1–7已读；候选未合成、未计算、未测量；碳氮化钒本身为已知材料，不宣称新化合物",
        "question": "在相同VN层厚、(111)织构、磁层磁矩和垂直各向异性下，低C替换能否通过p–d杂化与电子计数改变有效轨道Hall响应，使变化无法仅由电阻率、分流和界面转换解释？",
        "prediction": "条件性假说：若C确实进入N子晶格且保持单相岩盐衍生结构，C较N少一个价电子及不同p能级可能移动费米能附近反交叉和轨道Berry曲率。母体计算显示响应随能量改变，因此有效力矩电导可能出现非单调组成变化；不能事先断言增强、变号或给最佳y。若所有力矩变化在纠正分流、磁矩、粗糙及织构后完全消失，则否定当前电子结构控制解释；若出现相分离，该结果也不支持目标机制。",
        "basis": "文献事实：早期稿VN的轨道Hall电导在费米能附近具有能量依赖，5至7.5nm增强但10nm下降，磁层替换又显著改变效率。物理类比：C/N相邻轻元素替换避免直接引入重金属SOC，但不是等价替换；共价半径、键长及电子计数都会改变，不能使用自由原子大小直接推断化学压力。本站假说：在固定转换层下优先扰动源层阴离子杂化，可能区分轨道源与转换界面作用。未知：外延超薄低掺杂碳氮化物的真实位点、阴离子空位、偏析、互溶范围及化学势；不假定严格刚性能带或Vegard定律。",
        "difference": "VC、VN、V(C,N)已广泛用于硬质涂层，已有反应溅射、学位论文和早期制备专利，因此“合成碳氮化钒”必须排除为新颖点。本候选的具体差别是低C系列的轨道力矩电导与匹配织构/界面/磁各向异性对照。当前未完成专利家族、订阅引文和所有化学式变体检索，不能确认这一组合未有人研究。",
        "feasibility": "需要有可控C源的反应/共溅射、薄膜结构分析及微加工谐波Hall合作；先做VN母体、低C候选、相同实际N缺失而不加C的对照。y=0.02、0.05只可作为名义初筛点，并非最佳比例，优先由分析检出限与相纯度决定。用户Rigaku UltimaIV可辅助取向/杂相核验，不能识别稀C位点或单独测轨道Hall电导；不假定现有实验室具备此全部条件。",
        "risks": "C引入可形成游离碳、VC富集相或界面污染，并改变溅射动力学；XPS表面碳不等于晶格替换。C/N/O含量须用合适的深度分析与离子束/谱学方法交叉，结合STEM或掠入射结构核验。不同电子计数可能改变相稳定性、散射和低温超导背景，但不预测Tc。若只见电阻增加、织构破坏或磁死层，优先判为材料质量变化，不包装成轨道增强。",
        "nextStep": "先查V(C,N)轨道/自旋Hall及CoPt界面既有工作，同时用最小薄膜批验证能否获得真实低C、无游离碳的单相111织构；材料关未过则暂停器件批量制作。",
        "plan": [
          "查新：分别搜vanadium carbonitride、V(C,N)、VN carbon substitution、orbital Hall/torque、Co/Pt与专利学位全文，保留已有材料制备路线作为对照。",
          "材料关：同基底同厚度制备VN、低C系列和氮空位对照；独立测C/N/O及空间分布，结构、XRR和磁性参数一并记录。",
          "机制关：按实测片电阻分流校正，保留角度全谐波、频率及热背景；比较力矩效率和力矩电导，避免仅用效率绝对值作排名。",
          "计算可行时：先比较缺陷形成/相竞争与显式C/N排布，再求相同展宽下的轨道/自旋Hall；所有计算尚未运行。"
        ],
        "controls": [
          "VN母体与低C系列，至少两个重复生长批次",
          "不加C但匹配氮缺失的样品，区分C替换与N空位",
          "相同CoPt厚度/磁化/各向异性、111织构、表面粗糙与氧含量",
          "VN厚度固定并另做厚度系列，比较电流分流及频率热电背景"
        ],
        "falsifiers": [
          "C仅为表面污染或独立碳相，停止阴离子替换解释",
          "单相111织构及界面条件无法匹配，不进入物性归因",
          "纠正电阻和热背景后响应无显著差异，否定当前可测增强版本",
          "找到直接等价V(C,N)/CoPt轨道力矩工作，移入已有路线并寻找明确不同假说"
        ],
        "queries": [
          "2026-11-04: \"vanadium carbonitride\" \"orbital\" Hall torque",
          "2026-11-04: \"V(C,N)\" \"orbital Hall\"",
          "2026-11-04: \"VN\" \"Nb\" \"orbital torque\"（备选同族替换排查）",
          "2026-11-04: \"vanadium carbonitride\" patent thesis sputtering"
        ],
        "remainingChecks": [
          "本次只核定向网页检索、公开仓储摘要和专利说明线索；未全文审查专利权利要求与家族",
          "正式AFM终稿与补充材料未取得，须补核轨道/自旋转换模型及分流误差",
          "未完成C位点、阴离子空位、相稳定性和界面污染实验核验，不能承诺可合成或性能改善"
        ],
        "priorArt": [
          {
            "title": "Efficient magnetization switching driven by orbital torque originating from light 3d-transition-metal nitrides",
            "url": "https://arxiv.org/abs/2601.01115",
            "overlap": "母体VN/CoPt轨道力矩机制已知；不能把轻金属氮化物轨道流本身当新方向",
            "access": "v1十二页，正文方法主图及表1实际读，独立SI未得；正式AFM仅摘要"
          },
          {
            "title": "Evolution of microstructure, mechanical and tribological properties of vanadium carbonitride coatings sputtered at different nitrogen partial pressures",
            "url": "https://sam.ensam.eu/bitstream/handle/10985/19686/LABOMAP_SCT_2019_NOUVEAU_3.pdf?isAllowed=y&sequence=1",
            "overlap": "碳氮化钒反应溅射及结构调控已有，材料存在与制备方法不能称新",
            "access": "机构仓储公开稿定向检索的摘要与首页片段；未精读全部方法与图"
          },
          {
            "title": "Formation and sintering of vanadium carbonitride",
            "url": "https://repository.up.ac.za/items/7e9d9f1b-73af-4669-8dd2-1574dcf3dbbf/full",
            "overlap": "2020学位论文已有碳氮化钒形成与烧结路线，不能把碳氮混合阴离子视为未经合成物",
            "access": "官方机构仓储元数据与摘要；未读完整学位论文"
          },
          {
            "title": "US3745209A Process for the preparation of vanadium(carbo)nitride",
            "url": "https://patents.google.com/patent/US3745209A/en",
            "overlap": "1973专利已有碳氮化钒制备；本候选只能讨论不同物性与限定器件设计",
            "access": "专利公开说明及日期线索；未完成权利要求和家族审查"
          }
        ]
      },
      {
        "id": "ti-carbonitride-site-correlation-oxidation-localisation",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 2,
        "title": "Ti₂(C₀.₅N₀.₅)Tₓ中C/N位点关联设计：氧化阈值是否取决于局域化学环境而非平均掺杂",
        "material": "已知Ti₂C₀.₅N₀.₅Tₓ组成内的条件性C/N短程关联结构设计；与随机C/N占位及Ti₂CTₓ母体对照，不宣称该化学式为新材料",
        "evidenceLevel": "本期Ti₂CTₓ主文、Methods与选定SI实际精读；候选结构未合成、未计算、未测量，C/N关联可控性未知，查新未完成",
        "question": "相同平均C/N含量、端基、层数及氧化剂剂量下，成片的N富集配位环境与随机分散N能否造成不同的氧化前沿连通性，并改变进入跃迁输运的阈值？",
        "prediction": "条件性假设：若N富集区域改变Ti局域成键且形成不易氧化的连通路径，则在平均N相同和可比总含氧量时，短程关联样品可能仍保留更长电子局域长度；若只形成绝缘氮氧化物或局域势涨落，则关联反而加剧局域化。两种结果都可检验，不能预言电导必然增加。若差异仅由端基/厚度解释，则否定独立C/N关联控制图像。",
        "basis": "文献事实：Ti₂CTₓ同一折叠片的Ti/O随层数改变，单层绝缘、多层可保持导电；低温W分析区分跃迁与临界幂律。最近邻事实：Ti₂C₀.₅N₀.₅Tₓ及多个C/N比例已有合成和专利，N替换本身不是新预测。物理类比：C和N为相邻非金属而非等价同族替换；N多一个价电子、不同电负性，改变Ti—X共价/电荷分布，不能视作单纯化学压力。本站假说：相同平均成分的位点关联改变局域反应及渗流。未知：端基耦合、实际氧化态、C/N有序稳定性和动力学可控性；没有使用虚构离子半径或DFT能量。",
        "difference": "排除“把C换N即可得到新MXene”的普通路线；具体差别为固定已知平均Ti₂C₀.₅N₀.₅组成，比较经实测或原子模型定义的C/N短程关联与随机分布，在匹配层数、端基和氧化剂暴露后研究电子局域化，而非重复已有电池容量筛选。该差别尚未确认无等价报道。",
        "feasibility": "优先进行小模型可验证计算设计：相同超胞与端基、电中性条件下建立随机和团簇C/N配置，先比较结构是否保留，再计算水/氧初始吸附反应路径；计算未实施。实验仅在先证明MAX前驱体/刻蚀后MXene能保留C/N关联时进入输运。用户UltimaIV只能查宏观主相，难分C/N位点，需XPS/NMR/EELS等合作。",
        "risks": "C/N短程关联可能在合成或刻蚀中消失；端基变化和Al残留会主导反应；N掺入可能是表面有机官能团而非晶格X位；碳氮化物的选择刻蚀窗口不同，不可直接照搬本篇LiF/HCl路线。高分辨C/N化学图可能受束损伤影响。",
        "nextStep": "先核2021碳氮化物文章与专利家族，排除已有相同位点关联/氧化输运工作，再做电中性的小模型可行性比较；无位点关联证据时暂停实验立项。",
        "plan": [
          "母体Ti₂CTₓ、已知碳氮化物平均同组成的随机/关联模型及适当端元；固定表面端基和空位，不把改变N含量与改变关联混在一起。",
          "先核C/N实际占位和短程关联，结合XPS化学态、EELS/固体NMR及主相衍射；只有N1s信号不足以证明X位取代。",
          "匹配层数和片径，使用同等氧/水暴露时间，测电导温依赖及W(T)、实际氧化程度；检验相同平均氧含量下是否仍有输运差别。"
        ],
        "controls": [
          "相同平均C/N和端基的随机配置",
          "Ti₂CTₓ母体与未经暴露样",
          "同批次厚度和片径匹配",
          "残Al/氧空位及表面含氮有机物排除"
        ],
        "falsification": [
          "若C/N关联无法合成/保持或只在不同端基样品出现，则暂停该结构设计路线。",
          "若匹配实际氧化程度、片径/层数后差别消失，则否定独立短程关联效应。",
          "若主相转成TiN/TiOₓ等竞争相，则不得继续用MXene局域化模型解释。"
        ],
        "noveltyChecks": [
          "检索日期2026-11-04；已检Ti2C nitrogen oxidation MXene、Ti2C1-xNx、Ti2AlC0.5N0.5 MXene oxidation transport及专利/学位关键词。",
          "已发现2021 Ti₂C₀.₅N₀.₅Tₓ实验论文及TW202026245A多个C/N组成，已排除“组成未报道”主张。",
          "论文、会议摘要、专利摘要与IITMadras学位官方页面完成线索查验；未覆盖全部专利家族权利要求、原子级占位文献和学位全文。",
          "下一步必须检Ti2(C,N)短程有序/cluster/random、氧化输运及终端配位关联，当前只能标待查新物理假设。"
        ],
        "priorArt": [
          {
            "title": "Tunable charge transport in Ti2CTx MXene flakes and printed thin films: a route to designing high-performance MXene devices",
            "url": "https://doi.org/10.1038/s41699-026-00748-4",
            "overlap": "氧化、层数与电子局域化的实验母体；已知控制氧化设计并非本假设首创。",
            "access": "本轮主文/Methods/部分SI实际精读"
          },
          {
            "title": "Synthesis of new two-dimensional titanium carbonitride Ti2C0.5N0.5Tx MXene and its performance as an electrode material for sodium-ion battery",
            "url": "https://escholarship.org/content/qt5197c5b4/qt5197c5b4_noSplash_8203969a97a2c0603601437c20728ee2.pdf",
            "overlap": "明确已知C/N混合MXene，禁止称Ti₂C₀.₅N₀.₅为本站新组成。",
            "access": "机构仓储官方检索摘录，未逐页精读，不计本期论文数"
          },
          {
            "title": "MXene particulate materials, method for producing these particulate materials, and secondary battery",
            "url": "https://patents.google.com/patent/TW202026245A/en",
            "overlap": "专利表2列C/N=0.9/0.1至0.1/0.9系列，普通N含量系列已有。",
            "access": "专利公开检索摘录，未核全家族权利要求"
          },
          {
            "title": "Synthesis and characterization of MAX phases and their 2D derivative MXenes",
            "url": "https://www.iitm.ac.in/ta/node/12711",
            "overlap": "MAX碳氮化物与Ti₂CTₓ保存介质的学位线索，不能称相关化学无人研究。",
            "access": "IITMadras官方学位介绍页摘录，未取得全文"
          }
        ],
        "falsifiers": [
          "若C/N关联无法合成/保持或只在不同端基样品出现，则暂停该结构设计路线。",
          "若匹配实际氧化程度、片径/层数后差别消失，则否定独立短程关联效应。",
          "若主相转成TiN/TiOₓ等竞争相，则不得继续用MXene局域化模型解释。"
        ],
        "queries": [
          "检索日期2026-11-04；已检Ti2C nitrogen oxidation MXene、Ti2C1-xNx、Ti2AlC0.5N0.5 MXene oxidation transport及专利/学位关键词。",
          "已发现2021 Ti₂C₀.₅N₀.₅Tₓ实验论文及TW202026245A多个C/N组成，已排除“组成未报道”主张。"
        ],
        "remainingChecks": [
          "论文、会议摘要、专利摘要与IITMadras学位官方页面完成线索查验；未覆盖全部专利家族权利要求、原子级占位文献和学位全文。",
          "下一步必须检Ti2(C,N)短程有序/cluster/random、氧化输运及终端配位关联，当前只能标待查新物理假设。"
        ]
      }
    ],
    "rejected": [
      {
        "title": "直接将碳氮化钛或碳氮化钒的存在称为新材料",
        "url": "https://patents.google.com/patent/US3745209A/en",
        "reason": "已有制备、论文、学位与专利，候选仅保留有具体物性判据的设计。"
      }
    ]
  },
  {
    "date": "2026-11-03",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-03",
    "scope": "基于本期真实阅读的Ca₂CoN₂正文、SrTiO₃公开v1和SFRO早期公开稿提出三项可证伪材料设计。查新包括论文、预印本、专利和学位线索，实际范围逐项列出；未检全权利要求及所有学位全文，均标needs-review。",
    "limitations": [
      "三个候选均未合成、未测量、未完成新DFT或声子计算；组成点为探索设计，不是最优组成。",
      "同位素STO、Ca/Sr/Ba端元及磁性稀释本身早有研究；这里只讨论有具体对照的组合判别，不能称全球首次。",
      "SFRO正式版与2023公开稿存在版本差异，相关假说只能以已读的早期证据为条件。"
    ],
    "ideas": [
      {
        "id": "ca-co-n-zn-versus-sr-exchange-dilution",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 1,
        "title": "Ca₂(Co₁₋ₓZnₓ)N₂与(Ca₁₋ᵧSrᵧ)₂CoN₂：区分磁格点稀释与桥接网络变形",
        "material": "同一Na₂HgO₂型母相的两条条件性候选固溶系列；具体占位、固溶度与高压相稳定性未知",
        "evidenceLevel": "11-02正式论文，11-03补读主文/Methods和SI；候选未合成、未计算、未测量，未确认新颖性",
        "question": "双k调制中较小平均有序磁矩，是能被非磁缺陷选择性钉扎的振幅柔性，还是主要由桥接几何控制的交换比值？",
        "prediction": "若低比例Zn²⁺能在保留线性配位和N占位时替代Co²⁺，其d10无自旋主要移除磁格点；若Sr²⁺进入Ca位则保持Co磁格点数量，但改变Co—N—(Ca/Sr)—N—Co桥接几何。条件性可证伪预测是：在按实测晶格和局域键几何匹配后，Zn系列可能先显著展宽/钉扎磁卫星峰并降低有序谱重，而Sr系列更主要推动传播矢量k与锁定温度；若两系列所有变化均被结构变量解释，则否定“独立稀释效应”的简单版本。不能预言k必然向0.65移动，更不能保证生成自旋液体。",
        "basis": "文献事实：Ca₂CoN₂主相I4/mmm，线性Co²⁺d7，5Kk=0.5665(1)，最大振幅约5μB而平均约2μB，约30K锁定；Co—N—Ca—N—Co长路径使J1/J2/J3竞争。最近邻事实：同结构AE₂ZnN₂(AE=Ca,Sr,Ba)已知，支持Zn二价线性氮配位与碱土位化学的讨论，但不证明Co/Zn互溶。物理类比：Co²⁺换Zn²⁺名义电荷不变、磁矩被稀释；Ca²⁺换Sr²⁺同族等价，在相同配位下通常尺寸更大，但真实键角/化学压力方向必须实测。本站假说：用两条系列和结构匹配控制把磁格点变化与桥接几何变化拆开。未知：分配系数、非平衡占位、竞争相与氮缺陷。",
        "difference": "母文已建议化学掺杂，普通“掺杂找自旋液体”不是新方向。具体差别是以非磁Co位Zn稀释和非磁桥接Ca位Sr替换作为成对变量，检验平均磁矩与卫星峰宽/波矢是否可解耦。Ca₂ZnN₂、Sr₂ZnN₂和Ca₂CoN₂本身都不是新材料；候选固溶系列及比较策略尚待查新，不能称无人做过。",
        "feasibility": "建议仅在有气敏氮化物/叠氮化物及多砧高压资质合作组探索。母体8GPa、800°C并非两候选的已验证配方。名义x/y=0、0.01、0.03只是初筛设计；须先看实际占位和主相，不能作为最优成分。用户已确认Rigaku UltimaIV可辅助密封粉末主相筛查，但不能独立区分轻元素N占位、钴/锌精细占位和磁双k。WDS/ICP、同位点结构及中子实验均需合作。",
        "risks": "Zn可能只形成稳定Ca₂ZnN₂独立相或促进Co金属析出；Sr可能引起不同配位/多型而不是温和化学压力；氮空位会同时改价态和交换。母体已有约5%未知相、少量铁磁杂质，掺杂后若杂相变化，磁矩归一化会混淆。两条系列即使同平均晶格也不保证同局域结构。",
        "nextStep": "先查Co/Zn氮化物互溶与Ca/Sr钴氮化物结构数据库/专利及失败合成记录，再各做一个低比例合作炉次；无位点/主相证据不进入完整低温磁序系列。",
        "plan": [
          "对母体和两类低替换粉末密封XRD、WDS/ICP实测Co/Zn/Ca/Sr，独立核查氮含量；相同晶格峰移动不等于目标位点确认。",
          "主相保留后再比较同批磁化、比热和温变中子卫星；提取k、峰宽、锁定温度、弹性有序谱重，明确仪器分辨率与杂相模型。",
          "选择实测桥接几何相近的Zn/Sr样品对，比较卫星展宽与k漂移；条件允许做低能非弹性谱，区分冻结无序和动态涨落。",
          "第一性原理或有效自旋模型仅作为未来最小计算：先验证混合位点结构和价态，检验不同局域构型而非只用平均晶格；目前未执行任何计算。"
        ],
        "controls": [
          "同一高压装配母体重复炉次；密封称量、胶囊背景和Co金属铁磁小分量对照。",
          "Ca₂ZnN₂/Sr₂ZnN₂已知端元仅作结构竞争相参考，不直接假定全固溶。",
          "同实测组成不同高压/热历史与多颗微晶成分分布，排查偏析；结构匹配以实际键几何为准。"
        ],
        "falsifiers": [
          "Zn/Sr不进入相应位点或只在第二相：停止候选系列解释。",
          "出现显著N缺位/价态改变：不能当名义等价替换；先重新定义候选。",
          "样品几何/杂相修正即可解释有序磁矩变化，否定独立稀释证据。",
          "低比例就破坏目标结构且无法识别可重复相区：停止向高掺杂或自旋液体外推。"
        ],
        "queries": [
          "2026-11-03: \"Ca2CoN2\" \"Sr\"",
          "2026-11-03: \"Ca2CoN2\" \"Zn\" solid solution",
          "2026-11-03: \"Ca2CoN2\" patent thesis substitution",
          "2026-11-03: \"Ca2ZnN2\" \"Sr2ZnN2\" synthesis"
        ],
        "remainingChecks": [
          "搜索返回LMU原始数据、2019会议研究线索和数据库异构结构，未发现可直接确认本两条系列的完整实验论文；这不是新颖性证明。",
          "需检索Ca2Co1-xZnxN2/(Ca,Sr)2CoN2及下标/空格变体，查ICSD/MaterialsProject具体多型，不把相同化学式的预测相当本文I4/mmm实验相。",
          "专利和学位仅完成关键词线索检索，未覆盖专利家族、全部学位全文和未公开研究。",
          "Co/Zn在N线性配位下的有效半径不能随意套用六配位Shannon数值；需实际结构和成键计算。"
        ],
        "priorArt": [
          {
            "title": "Complex magnetism in a transition metal nitride",
            "url": "https://doi.org/10.1038/s41467-026-78995-8",
            "overlap": "高压母体、双k结构与泛化学掺杂建议均已有，不能称掺杂想法首创。",
            "access": "本轮全文/Methods与部分SI已读"
          },
          {
            "title": "Data to: Complex Magnetism in a Transition Metal Nitride",
            "url": "https://data.ub.uni-muenchen.de/853/",
            "overlap": "原始粉末XRD/中子/磁化数据仓储，可用于复核母体，不是新材料预测。",
            "access": "官方机构仓储元数据核验"
          },
          {
            "title": "Discovery of earth-abundant nitride semiconductors by computational screening and high-pressure synthesis",
            "url": "https://doi.org/10.1038/ncomms11962",
            "overlap": "Ca₂ZnN₂及邻近氮化物已有合成；Zn端元不是本站新预测。",
            "access": "本轮出版社检索摘录及Methods局部，不计本期精读论文"
          }
        ]
      },
      {
        "id": "sfro-ca-ba-variance-matched-lattice",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 11,
        "title": "等平均结构而不同A位尺寸方差：Ca/Ba双替换SFRO能否分开平均应变与局域轨道无序？",
        "material": "候选(Sr₁₋ₓ₋ᵧCaₓBaᵧ)₂FeReO₆低比例A位共替换；x、y与占位/氧含量均须实测",
        "evidenceLevel": "正式AFM摘要与对应2023早期公开稿正文实际读取；候选未合成、未计算、未测量，查新未完成",
        "question": "若把平均晶格和长程应变尽量匹配，局域A位尺寸分布能否仍改变氧八面体倾角分布、Re轨道偏振及易轴转变的宽度？平均化学压力是否足以描述SFRO？",
        "prediction": "条件性猜想：在同样实际Fe/Re比例、氧化态和B位有序度下，Ca/Ba共替换样品若保持与母体近似平均晶格，但增加局域键角分布，应更可能改变磁各向异性转变的空间/温度分布及展宽，而非仅使全部样品按同一个平均晶格参数平移。若局域分布与宏观各向异性均不受影响，或所有变化都能由平均应变/反位解释，则否定局域尺寸方差具有额外控制作用的简单版本。不预言新的Tc数值或必然获得绝缘态。",
        "basis": "文献事实：早期公开稿在STO/KTO压缩/拉伸约束下发现氧八面体倾转、ReXLD和磁易轴协同反转。物理类比：Ca/Sr/Ba同属碱土族，名义二价A位替换可尽量避免直接电子计数改变；Ca相对Sr较小、Ba较大，但有效配位、键价和局域松弛会改变半径模型的有效性。本站假说：组合两种相反尺寸偏差，可能在较小平均变化下放大局域分布，从而考验“平均应变唯一控制”的解释。未知：共溶范围、A位偏聚、实际价态、局域结构，以及是否能制得满足匹配条件的样品均未证实。",
        "difference": "A₂FeReO₆的Ca/Sr/Ba端元、简单化学压力、Fe/Re偏比导致绝缘和B位有序控制都已有工作，不能算新材料发现。候选的具体差别是共替换组成配对+实测平均结构匹配+局域结构/易轴分布联合判据，不以“换Ca或换Ba”本身称创新。当前尚未排除已有三元固溶或同等尺寸方差设计，必须needs-review。",
        "feasibility": "组成初筛可先做母体、低Ca、低Ba及共替换四组少量样品，以实际成分和结构是否可匹配为第一关；例如x=0.02和0.05仅为名义探索点，y由相/结构校核选择，不宣称最优比例。薄膜易轴验证需PLD、RSM、STEM或总散射、磁化及可得的Re谱学协作。用户已确认Rigaku UltimaIV可承担初步相纯度/平均峰位核验，不能单独证明局域氧倾角或轨道偏振；不假定用户有PLD或同步辐射。",
        "risks": "Ca/Ba替换可能同时改变容忍因子、B位反位、氧缺陷和生长动力学；平均体积相同不等于局域键角或有效应变相同。粉末晶界磁性不可直接对比薄膜面内/面外易轴。若共替换引起杂相、偏聚或严重B位无序，不能将磁响应展宽归为目标机制。未执行形成能、声子或SOC计算。",
        "nextStep": "先查已知三元A位固溶与尺寸方差研究；并用母体及一个低比例共替换探索样品验证同一主相、真实Ca/Ba含量与平均结构可匹配，未通过不投入完整薄膜生长。",
        "plan": [
          "查新关：按Sr–Ca–Ba–Fe–Re–O及省略Sr的(Sr,Ca,Ba)₂FeReO₆、A-site disorder/sizevariance、各向异性关键词核三元固溶、专利家族与学位全文。",
          "材料关：独立成分定量、相纯度与Fe/Re有序/氧价态分析；匹配平均晶格只是必要条件，不能替代局域结构核验。",
          "机制关：在一致厚度/衬底/氧压条件下比较纯Sr、单替换与共替换，用RSM分开松弛，用STEM/PDF检验键角分布，再测易轴和重复升降温。",
          "计算关：若合作计算可得，先在相同平均晶胞中比较多个A位排布和相同氧缺陷/反位模型，再逐项释放结构约束；计算尚未运行，不写结果。"
        ],
        "controls": [
          "母体与Ca-only、Ba-only、Ca/Ba共替换，实际Fe/Re比例及氧含量匹配。",
          "同薄膜厚度、衬底终止、温场历史和仪器背景；磁化需裸衬底扣背景。",
          "相同平均晶格但不同局域方差的有效配对；若没有这样的配对，不声称已隔离方差变量。",
          "B位反位率及成分空间分布独立控制，避免把相分离和磁性杂相当新态。"
        ],
        "falsifiers": [
          "共替换主相无法形成或Ca/Ba偏聚：暂停该组成路线，不外推高比例端元。",
          "全部磁变化随Fe/Re偏比/氧缺陷而非局域分布变化：否定尺寸方差为主导的当前假说。",
          "在结构/成分误差内共替换与母体无可分辨差异：不能宣布发现隐蔽新效应。",
          "查到直接等价三元固溶+匹配结构/各向异性研究：转入既有路线，不继续称新设想。"
        ],
        "queries": [
          "2026-11-03：\"Sr2FeReO6\" \"Ca\" \"Ba\" substitution disorder",
          "2026-11-03：\"Sr2FeReO6\" \"chemical pressure\" variance",
          "2026-11-03：\"Sr\" \"Ca\" \"Ba\" \"FeReO6\" disorder variance",
          "2026-11-03：\"Sr2FeReO6\" \"size variance\"",
          "2026-11-03：\"Sr2FeReO6\" \"Ca\" \"Ba\" thesis solid solution",
          "2026-11-03：site.patents.google.com \"FeReO6\" \"Ca\" \"Ba\""
        ],
        "remainingChecks": [
          "尚未覆盖全部化学式变体、订阅数据库、专利家族和学位正文；定向网页检索命中少不证明无人做过。",
          "补正式AFM全文及SI，确认最终版与2023早期稿的结构/磁谱差别。",
          "同平均半径是设计启发，实际须用配位与实测结构匹配，不直接使用自由原子半径或假定严格Vegard定律。"
        ],
        "priorArt": [
          {
            "title": "Orbital Engineering through Strain-Induced Spin–Orbit–Lattice Coupling in Sr₂FeReO₆ Double Perovskites",
            "url": "https://doi.org/10.1002/adfm.79336",
            "overlap": "母体应变—八面体—轨道—易轴机制；不能把该机制本身当新方向",
            "access": "2026正式摘要；2023早期ResearchSquare正文Methods图1–5读完，正式全文未取得"
          },
          {
            "title": "Spin–Orbit-Lattice Locking in Strain-Engineered Sr₂FeReO₆ Double Perovskites",
            "url": "https://doi.org/10.21203/rs.3.rs-3373483/v1",
            "overlap": "实际精读母体证据，提出局域分布与平均应变区分",
            "access": "18页正文/Methods/图1–5；图2–5渲染查看；SI链接TLS失败"
          },
          {
            "title": "Room-Temperature Ferromagnetic Insulating State in Cation-Ordered Double-Perovskite Sr₂Fe₁₊ₓRe₁₋ₓO₆ Films",
            "url": "https://pubmed.ncbi.nlm.nih.gov/30489665/",
            "overlap": "Fe/Re偏比已能产生绝缘与磁性变化，是必须排除混杂而不是本站新预测",
            "access": "本次核官方PubMed摘要，未重读全文"
          },
          {
            "title": "B-Site Fe/Re Cation-Ordering Control and Its Influence on Magnetic Properties",
            "url": "https://doi.org/10.3390/nano12203640",
            "overlap": "B位有序控制已有，不能以回线变化单独证明A位局域效应",
            "access": "官方PubMed书目与摘要检索；未作为本期新增论文"
          },
          {
            "title": "Spin field effect logic devices",
            "url": "https://patents.google.com/patent/US8791515B2/en",
            "overlap": "已有专利举SFRO为双钙钛矿材料，设备应用不是新颖性依据",
            "access": "定向检索的专利说明线索，未完成权利要求及家族审查"
          },
          {
            "title": "Substitution Effects and Electronic Structure Studies",
            "url": "https://openscience.ub.uni-mainz.de/bitstreams/fc0f6e3d-75f3-4c40-95d6-880e357dccf9/download",
            "overlap": "Ca/Sr/Ba端元和尺寸影响已讨论，需继续检查全文是否含三元固溶",
            "access": "机构学位论文检索到相关局部文本，未读完全文"
          }
        ]
      },
      {
        "id": "sto-oxygen-mass-criticality-cavity-gradient",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 9,
        "title": "同位素质量与暗腔的两种“加重”：SrTi(¹⁶O₁₋ᵧ¹⁸Oᵧ)₃何时增强局域极化、何时失去腔调控增益？",
        "material": "候选：部分氧同位素交换SrTi(¹⁶O₁₋ᵧ¹⁸Oᵧ)₃自由膜，同一厚度/应变梯度下比较暗THz腔增量；不是新化学元素组合",
        "evidenceLevel": "关联本期实际读过的SrTiO₃腔实验；同位素诱导铁电与腔等效质量机制早有研究，组合判别方案未实验、未计算、查新未完成",
        "question": "重氧改变离子真实质量，腔在理论中改变集体软模有效质量；在相同裸膜软模失谐与局域应变条件下，两种作用能否简单相加，还是靠近与远离临界区时出现不同的增量响应？",
        "prediction": "条件性假说：若腔主要通过抑制软模量子涨落起作用，适量重氧接近极化不稳定区时，腔引起的绝对极化增量可能增强；继续交换进入已较强极化区后，裸膜虽更铁电，腔的边际增量却可能变小。若只固定腔频率而不匹配裸膜软模，失谐本身也会制造峰值，所以不能把任何非单调都当作新机制。检验对象是独立标定后同一局域应变条件的极化/对称性增量，而非仅SHG强度比；不预言最佳y、Tc或效应大小。",
        "basis": "文献事实：本期37nm级STO膜软模与THz腔超强耦合，空间SHG变化正负并存，宏观转变温度没有在5K分辨内显著移动。1999年PRL已证明氧同位素交换可诱导STO铁电，2021年PNAS已提出腔重整化有效质量抑制量子涨落。物理类比：同位素保持名义电子计数、配位和同元素静态半径，比Ba/Ca替位更适合先分离质量与化学压力；仍可能有零点结构变化与交换退火缺陷。本站假说：真实质量与集体模质量重整化存在临界性和模式权重上的非等价，需以匹配失谐的二维实验矩阵判别。未知：重氧在释放膜中的深度分布、保留程度、混合质量无序及膜机械稳定性。",
        "difference": "“重氧STO可铁电”与“腔像增加离子质量”均非新观点；也不能把普通同位素铁电性再次立项。具体差别限于真实同位素质量×实测软模失谐×同一区域应变梯度的配对实验，检查腔增量是否与裸膜铁电性分离。当前未排除学位论文和相关作者尚未索引工作中的等价组合，暂不作新颖性结论。",
        "plan": [
          "先查新与试样关：核对2021腔论文、相关学位全文及专利家族，确认等价同位素-腔矩阵是否已做；否则保留为待查新假说。",
          "工艺关：在同批外延母片做轻氧热处理空白、部分重氧交换和回交换，SIMS或等效质量谱测实际y及深度；不把气体标称比例当成样品组成。交换温程先按合作实验室成熟流程评估，不在此虚构新配方。",
          "表征关：同厚度/氧缺陷/载流子基线和形貌条件，先测裸膜软模、线宽、SHG对称性与可得的绝对极化代理；再选择可调腔使归一化失谐和耦合条件有可比较区间。",
          "判别关：同点装拆、无共振等光路对照与重复温扫；优先比较绝对响应增量和基线误差，不用低基线附近发散的百分比。理论若开展，分别改变质量、势能面与腔耦合，计算尚未执行。"
        ],
        "controls": [
          "同批¹⁶O退火空白、¹⁸O样品、部分交换与回交换；实际氧含量和氧空位需与同位素含量分开测。",
          "同膜厚、同温度和局域应变梯度；不同时满足这些条件的点不强行配对。",
          "固定腔频率组与匹配裸模失谐组分列；腔Q、模式体积和探针Fresnel校正分别核对。"
        ],
        "falsifiers": [
          "若所有变化随氧空位/漏电而非实测y演化，停止纯质量机制解释。",
          "若失谐与应变匹配后不存在超出误差的腔增量差别，则否定所提临界协同的可检出版本，不用更换归一化方式制造效应。",
          "若同位素退火破坏膜、形成额外相或无法保持深度均匀，不进入昂贵腔/SHG阶段。"
        ],
        "feasibility": "用户确认的Rigaku Ultima IV只能协助平均相和晶格核对，无法分辨氧同位素比例或证明局域铁电性；需要氧同位素交换、SIMS、MBE膜与低温THz/SHG合作。先做查新和裸膜质量门槛，再评估同位素气体成本；本轮未购买、未合成。",
        "risks": "同位素交换处理会同时改变氧缺陷、残余应变和畴钉扎；混合质量会展宽软模；腔模式失谐与基线SHG变化易造成假协同。静态结构相同也不等于零点位移和有效势完全相同。不能保证重氧更好，也不能声称产生新的化学相。",
        "nextStep": "先读2021腔理论与现有学位论文相关章节，确认是否已有同位素-腔组合；随后在合作条件下用一组轻氧退火/部分重氧小样验证组成和软模可控性，未过关不制作整套腔。",
        "queries": [
          "2026-11-03: \"SrTiO3\" \"cavity\" \"isotope\"",
          "\"SrTi18O3\" \"cavity\"",
          "\"strontium titanate\" \"oxygen isotope\" \"ferroelectric\" Itoh",
          "\"cavity\" \"isotope\" \"ferroelectric\" patent thesis",
          "site:patents.google.com \"strontium titanate\" \"cavity\" \"isotope\"",
          "\"SrTiO3\" \"cavity\" \"isotope\" thesis",
          "\"SrTi18O3\" \"dark cavity\""
        ],
        "priorArt": [
          {
            "title": "本期：Cavity-engineered ferroelectricity in SrTiO₃",
            "url": "https://arxiv.org/abs/2610.40756v1",
            "overlap": "本期母体实验证据和应变/挠曲电机制；作者已建议应变场设计，不将单纯改变皱褶称创新。",
            "access": "实际读取主文与Methods、关键图及Extended Data；独立SI未取得。"
          },
          {
            "title": "Ferroelectricity Induced by Oxygen Isotope Exchange in Strontium Titanate Perovskite（1999）",
            "url": "https://doi.org/10.1103/PhysRevLett.82.3540",
            "overlap": "重氧诱导铁电已知，排除把同位素替换本身视为新材料发现。",
            "access": "官方APS摘要页实际核对；搜索取得官方PDF首页摘要，未精读整篇。"
          },
          {
            "title": "The ferroelectric photo ground state of SrTiO₃: Cavity materials engineering（2021）",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8346861/",
            "overlap": "腔增强集体有效质量的理论及既有同位素调控背景，二者类似不是本次首创。",
            "access": "机构公开稿/PMC检索结果实际核对相关段落；尚未逐项核全部SI。"
          },
          {
            "title": "On the origin of oxygen isotope exchange induced ferroelectricity in strontium titanate（2012）",
            "url": "https://doi.org/10.1140/epjb/e2012-30069-3",
            "overlap": "同位素效应并非只由单一Barrett拟合参数解释，限制简单质量故事。",
            "access": "作者所属Manchester研究门户摘要已读，未取得全文。"
          },
          {
            "title": "Cavity Control of Phase Transitions and Nonlinearities in Quantum Materials（学位论文线索）",
            "url": "https://arts.units.it/bitstream/11368/3093359/2/Shahla_PhD_Thesis%2836%20cycle%29-after%20correction%20PDFA.pdf",
            "overlap": "涉及STO腔非线性与同位素背景；可能有等价路线必须补核。",
            "access": "检索得到相关章节摘录，未完整精读全文，不作为已排除先例。"
          },
          {
            "title": "US20250199345A1 Resonant cavity with electro-optical tuning",
            "url": "https://patents.google.com/patent/US20250199345A1/en",
            "overlap": "STO等电光材料腔调谐邻近专利，不足以说明同位素暗腔方案被保护或未被保护。",
            "access": "检索摘要与材料清单；权利要求和专利家族尚未逐项核查。"
          }
        ],
        "remainingChecks": [
          "2026-11-03仅英文网页/论文索引与公开机构摘要的限定查新；中文/日文相关论文、学位全文与未索引稿未穷尽。",
          "相关学位论文和2021腔理论SI未逐节核对，专利权利要求未完成；不得称限定检索已确认新颖。",
          "实际氧同位素分布、缺陷和膜稳定性未测；未运行DFT、动力学或估算精确最优组成。"
        ]
      }
    ],
    "rejected": [
      {
        "title": "单纯重氧替换SrTiO₃以诱导铁电",
        "url": "https://doi.org/10.1103/PhysRevLett.82.3540",
        "reason": "1999年已有直接研究；不能当作本期新材料发现。"
      },
      {
        "title": "直接将Sr₂FeReO₆换成Ca/Ba端元",
        "url": "https://doi.org/10.1002/adfm.79336",
        "reason": "碱土双钙钛矿端元与化学压力已有大量工作，不能以简单换元素声称新颖。"
      }
    ]
  },
  {
    "date": "2026-11-02",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-02",
    "scope": "基于今日6篇实读论文，新增4项具体材料/同位素/占位或深度分布设计。分别检验多带散射、纯质量效应、表层磁性稀释和交换导数。所有候选尚未合成或计算，均待进一步查新。",
    "limitations": [
      "核查日期2026-11-02；逐项列出实际检索式、最近邻原始论文/预印本、博士论文和专利线索及未完成项。网页索引、摘要和局部正文不等于全文查新完成。",
      "普通Se替换FePS₃、均匀Zn掺MnTe、Cs₂Co混卤家族均已有先例，本页明确剥离已知部分；具体新差别仍不代表首创证明。",
      "同位素是材料质量设计，固定组成占位和深度分布是材料架构设计，不统称新化学化合物。用户设备可用性及稳定性均需先过门槛，先做最小筛选。"
    ],
    "ideas": [
      {
        "id": "lu-nb-ta-scattering-cdw",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 1,
        "title": "Lu(Nb₁₋ₓTaₓ)₆Sn₆：把高迁移率Hall、框架畸变和SOC效应分开",
        "material": "低Ta比例Lu(Nb₁₋ₓTaₓ)₆Sn₆候选固溶系列；Nb位占据与可合成性待验证",
        "evidenceLevel": "今日母体正文已读；Ta系列未合成、未计算、未测量；新颖性待进一步查新",
        "question": "能否保留CDW，而先削弱由高迁移率小口袋主导的低场Hall形状？若能否把散射、框架刚度变化与5d自旋轨道作用区分，而不是将所有变化解释为“化学压力”？",
        "prediction": "条件性预测：若Ta进入Nb位、低替换比例保留母相且主要增加合金散射，残余电阻应升高，低场电子型Hall贡献可能比CDW电阻异常更快减弱。判据不是“所有信号一起变小”，而是同一实测成分序列中Hall形状/迁移率特征与独立CDW结构信号的不同演化。若经无序程度匹配后Ta样品仍有独特Hall/能带变化，单纯散射不足，才进一步检验轨道杂化/SOC；若所有差异都被实测结构变化解释，则优先支持框架效应。不预言CDW温度单调升降，也不承诺新超导态。",
        "basis": "文献事实：今日LuNb₆Sn₆在79K有CDW电阻异常，高迁移率多带Drude图景解释大部分Hall，50–100K仍有系统残差。Nb/Ta同属第5族，4d/5d替换为尽量控制名义价电子计数同时改变轨道/SOC提供起点；实际载流子数和成键并不保证不变。尺寸相近只是定性出发点，不能在金属中随意套用Nb⁵⁺/Ta⁵⁺离子半径来证明同构或压缩方向。进一步的最近邻结构工作指向Lu–Sn柱与Nb–Sn支架的耦合，意味着Nb位替换也可能通过框架刚度/局域畸变改变CDW，而非只作用于kagome电子。本站推理：比较至少两类独立观测量和匹配对照，才有机会识别主导变量。",
        "difference": "LuNb₆Sn₆家族、CDW、小费米口袋和外压抑制DW都已有工作；Lu位尺寸掺杂亦为既有预测，不能当本站新方向。本候选的具体差别是Nb位低Ta固溶加“同残余电阻/同实测结构”的比较，检验Hall形状是否在CDW结构保留时被选择性削弱。当前未完成对Ta系列的化学式同义检索、数据库、专利家族和学位全文覆盖，不能宣称该组成或实验设计无人做过。",
        "feasibility": "母体有Sn自助熔剂路线，初筛只需结构/成分分析和9T量级PPMS。建议名义Nb位x=0、0.01、0.03仅为探索设计，不是固溶上限或最优掺杂量；Ta的反应动力学和分配系数可能迫使重新优化母体温程。WDS/单晶结构分析需平台或合作条件；无有效成分核验不应直接投入完整输运序列。压力和SOC开关计算可作为后续协作对照，不要求先购买或使用付费云计算。",
        "risks": "最大风险是Ta根本不进入目标位点，或引起第二相、残Sn和局域结构改变；小比例名义投料不能等同实测x。合金散射也可能改变费米口袋或CDW，未必只降低迁移率。没有直接磁性/对称性探针，任何Hall残差都不足以证明时间反演破缺。尚无本站稳定性、形成能或声子计算。",
        "nextStep": "先做母体与一个低Ta探索炉次，核对多颗晶体的主相、实际Ta/Nb和均匀性；确认可重复进入Nb位后，再扩为组成系列并在50–100K加密结构/输运观测。",
        "plan": [
          "相与位点关卡：粉末XRD排查第二相，WDS或经标定成分分析检查多颗晶体；需要时用单晶精修核Ta占位和Sn框架位置。仅见晶格峰移动不算位点确认。",
          "同片测量关卡：保留正负场原始电压和几何，联合拟合σxx/σxy，在50–100K加密温点，记录残余电阻、CDW异常、低场Hall形状和拟合超参数敏感性。",
          "增加结构判据：可得条件下做温变衍射/超晶格散射，避免把输运转变展宽全部归给CDW温度变化。样品几何和接触误差纳入逐片记录。",
          "机制关卡：利用母体重复炉次/同组成不同退火等调节无序，按实测残余电阻比较。若存在结构或能带差异，再设计同晶格SOC开关计算或独立压力对照；这些计算目前未执行。"
        ],
        "controls": [
          "同批母体和母体重复炉次；相同测量几何、扫场次序与温度标定。",
          "同Ta组成的不同缺陷/退火状态，确认退火未引起成分或第二相改变；残余电阻相等也不保证散射机制相同。",
          "实际成分、Lu/Sn占位及局域/平均结构控制，排查Ta只是改变Sn包裹或成核质量。",
          "高温与低温分别比较；不把两带示意强行用于低温多带区，不将不同晶体的79K和85K数据拼为一条趋势。"
        ],
        "falsifiers": [
          "主相不含可重复检测的Ta、或Ta只在第二相/助熔剂中：停止Nb位固溶解释。",
          "Hall变化随接触重做/电流改变而消失：先处理几何或热效应，不解释为新物性。",
          "低替换比例即破坏母相：不外推LuTa₆Sn₆端元稳定，不以此证明所有更低含量都不可能。",
          "Hall与独立CDW结构信号严格共同演化，或高迁移率未减而Hall大变：否定“主要由散射选择性削弱”的简单版本，保留其他机制。"
        ],
        "queries": [
          "2026-11-02：\"LuNb6Sn6\" \"Ta\" doping alloy；\"LuTa6Sn6\"；\"Lu(Nb\" \"Ta\" Sn6。",
          "2026-11-02：site.patents.google.com \"LuNb6Sn6\"；\"LuNb6Sn6\" thesis tantalum。",
          "最近邻：Stability Frontiers LnNb6Sn6；Pressure suppresses density wave LuNb6Sn6；LuNb6Sn6 dHvA。"
        ],
        "remainingChecks": [
          "检索已记录，但前轮网页接口连接失败、Crossref宽泛查询返回无关结果、化学式arXiv召回不全；后轮网页检索恢复。未命中不作为新颖性证明。",
          "补齐含下标/空格的Nb–Ta混合化学式、已知AM₆X₆结构数据库与Ta–Sn竞争相、全文SI中的失败合成记录。",
          "专利及学位仅有定向查询，未完成专利家族、所有机构仓储和未公开研究覆盖。",
          "补读2025结构/压力原始全文和SI；当前部分出版社403、OSTI下载失败。核对2025更正中图5场向配色，避免误用各向异性数据。"
        ],
        "priorArt": [
          {
            "title": "Multiband-Induced Complex Magnetotransport in LuNb₆Sn₆",
            "url": "https://arxiv.org/abs/2610.41409v1",
            "overlap": "母体生长、79K CDW、多带Hall与转变区残差，是本推演的实际证据。",
            "access": "今日已读正文I–IV、Methods、表I/II、图1–5；无独立SI。"
          },
          {
            "title": "Stability Frontiers in the AM₆X₆ Kagome Metals",
            "url": "https://doi.org/10.1021/jacs.4c16347",
            "overlap": "Nb–Sn框架、稀土填充与DW已有结构背景；Lu位尺寸路线不能包装成新方向。",
            "access": "本次核出版社元数据/摘要及OSTI检索到的局部正文；完整下载失败，未计新增全文精读。"
          },
          {
            "title": "Pressure suppresses the density wave order in kagome metal LuNb₆Sn₆",
            "url": "https://doi.org/10.1103/hsdc-9j7p",
            "overlap": "外压调节框架与DW已有先例，本候选不将压力抑制当新预测。",
            "access": "作者主页书目及OSTI首页/摘要线索；全文下载失败，未独立重分析数据。"
          },
          {
            "title": "Fermiology of LuNb₆Sn₆ probed by dHvA oscillations",
            "url": "https://journals.aps.org/prb/accepted/10.1103/cfgl-ggn6",
            "overlap": "小费米口袋是已有结果，不能把新增振荡测量本身称为创新。",
            "access": "本次核APS accepted官方摘要；正式版本与作者稿差异未全文比对。"
          }
        ]
      },
      {
        "id": "2026-11-02-feps3-sulfur-isotope-mass-disorder",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 4,
        "title": "FeP(³²S₁₋z³⁴Sz)₃同位素晶体：把声子质量、局域各向异性与无序从化学替换中拆开",
        "material": "拟议稳定硫同位素晶体FeP(³²S₁₋z³⁴Sz)₃：先比较³²S富集端元、³⁴S富集端元与天然硫基线；只有端元证实可分辨质量效应后，再做中间混合同位素成分。它是同位素材料设计，不宣称新化学化合物。样品未制备、模式计算未执行。",
        "evidenceLevel": "基于今日已读FePS₃主文/SI的可检验假设；在2026-11-02列明检索式与公开来源范围中未见“同位素端元+混合系列、相同失谐下比较磁振声子耦合与展宽”的直接报道。学位全文、专利族和收费数据库未穷尽，证据不足以确认新颖性，暂不建议直接立项或采购。",
        "question": "今日论文把随温度减弱的λ与子晶格磁化下降联系，但峰位失谐、耦合强度与热展宽会同时变化。能否用元素化学组成基本不变的同位素质量旋钮，区分真正的自旋–晶格矩阵元变化、模式零点位移归一化，以及无序造成的可辨识度损失？",
        "prediction": "在保持结构、电子数和磁序相同的Born–Oppenheimer近似下，更换稳定硫同位素首先改变质量加权动力学矩阵，而不直接改变静态电子势能面的交换和单离子各向异性。若目标P₃模含可观S位移，³⁴S端元应相对³²S出现与该本征矢一致的声子频移；磁振子裸隙的一阶质量效应预期较小，但零点结构/自旋声子修正允许其非零，必须测量。较重同位素降低声子能量可能增大与磁振子的失谐，反而使所需共振场上移，不能保证低场改善。扣除各成分实测失谐及量子位移归一化后，若微观磁弹导数近似不变，归一化耦合应相容；中间随机同位素成分可能主要增加声子线宽，使反交叉更难分辨。没有给频移、Tc、稳定性或耦合的虚构数值。",
        "basis": "母论文实读证据包括70–85 K反交叉进入9 T、75 K裸模相交与混合模最小间距不同、等耦合三模拟合、85 K以上分辨能力丧失。已有FeP(S,Se)₃研究表明化学取代还会改变结构磁态，不能仅归因原子质量。故选同位素端元先建立“质量变化但化学势能面尽量相同”的基线，再用混合成分检验质量无序；必须通过实际本征矢而不是全体频率统一按硫质量平方根缩放。",
        "difference": "已做的Se替换、Fe/Mn或Fe/Co混合、温度/压力调谐与共振激光增强不作为新方向。拟议区别是同位素端元与混合系列的成套对照，在相同温度及相同裸模失谐条件下分别比较声子频率、磁振子隙、线宽与耦合归一化，检验λ减弱是否可被纯失谐或展宽伪装；该区别仍须进一步查新。",
        "feasibility": "先只做公开结构的质量替换本征模敏感性与既有母样品复测，不假设已经完成DFT。后续需有FePS₃高质量单晶生长能力、稳定同位素原料来源及IRMS/SIMS等同位素定量合作；XRD/EDS不能区分³²S和³⁴S。Rigaku Ultima IV可用于相/晶格一致性筛查但不测同位素比例。还需低温偏振Raman和≤9 T磁体；用户是否具备这些设备尚未确认。不得凭普通室温XRD替代低温耦合测量。富集硫有成本，本提案未采购或使用付费云资源。",
        "risks": "低能P₃若主要是Fe位移，硫同位素频移可能太小而不值得生长；混合同位素质量无序、化学杂质、硫空位及生长批次均可展宽谱线。改变生长原料可能同时改变缺陷而违反纯质量控制。近反交叉区域模式混合会改本征矢，不能固定一个有效质量拟合全场。λ、峰宽和背景可互相补偿，必须比较含线宽模型与拟合协方差。Raman仅近Γ证据不支持声子/磁振全布里渊区拓扑或热Hall结论。",
        "nextStep": "优先完成目标P₃的S参与度和两端元纯质量频移可辨识度评估，并向母论文作者确认原始拟合误差与同位素先例；通过后再评估同位素原料及生长方案。未通过查新、方法和设备三个门槛前，只作为needs-review研究设想。",
        "plan": [
          "阶段0：查得母样品结构、磁序与目标P₃模本征矢，保持同一力常数矩阵只替换质量，评价端元与随机同位素模型；这一步尚未运行，不能写成DFT预测结果。若需要新DFT，单独报告泛函、磁构型、力常数收敛和质量后处理，不将质量后处理冒称新结构稳定性计算。",
          "阶段1：对天然硫母样品复现70–85 K场扫，固定偏振、光子能、厚度与激光功率，保留原始Stokes/anti-Stokes、峰宽与温度计记录，比较二模与含反常项三模残差。",
          "阶段2：仅在模式敏感度与误差门槛通过后，制备³²S/³⁴S富集端元；至少有独立批次对照，确认相、晶格、Fe:P:S、厚度及同位素比例，避免含天然硫的前驱体或残留输运介质稀释标记。未制定或执行封管/炉温配方。",
          "阶段3：先用远离反交叉的场区约束裸声子、磁振子和线宽，再以场补偿失谐到相似值比较混合谱；同时比较相同绝对温度和相同T/TN两套切片，避免磁有序程度不匹配。",
          "阶段4：只有端元显示可重复质量效应且质量可控，再增加中间混合同位素成分；检验额外展宽能否解释表观λ变化，避免把峰不可分辨误认为耦合消失。"
        ],
        "controls": [
          "天然硫基线与两富集端元：端元减少质量分布宽度，中间成分专用于质量无序检验；同位素比必须实测。",
          "同温同失谐、同厚度、同偏振、同激光能量/功率；使用anti-Stokes与功率依赖排除同位素相关热导差引起的局域加热。",
          "用XRD/必要的局域结构、成分与磁化/TN检查排除化学缺陷、相变、磁各向异性显著改变；不能仅以无杂峰宣布全部一致。",
          "以实测模式本征矢和质量归一化定义磁弹矩阵元；不对多原子模式直接套用单原子M^(-1/2)或把频率变化当λ增强。",
          "所有批次使用同一预先确定背景与线型；bootstrap/重复样品报告参数相关性、不同耦合约束拟合残差与可辨识区间。"
        ],
        "falsifiers": [
          "若目标P₃的S质量敏感性小于可验证的仪器/拟合不确定度，停止同位素生长方向，不能靠提高拟合自由度制造频移。",
          "若端元相、化学组成、晶格或磁性差异超过同批基线，纯质量解释失败，先解决生长与缺陷；不能把其归为预期同位素磁性。",
          "若等失谐、等有序程度且正确量子位移归一化后λ仍呈大于误差的系统变化，否定“微观磁弹导数近似不变”的简化假设，需检验零点结构/磁交换反馈。",
          "若混合成分的反交叉不可见仅因线宽变大，而谱线模型仍允许原有λ，则不能声称磁振声子耦合消失。",
          "若完整查新发现同位素端元/混合对照的同等研究，转为复现/方法验证，不作为新材料课题发布。"
        ],
        "queries": [
          "FePS3 FePSe3 mixed sulfur selenium magnon phonon coupling substitution FePS3-xSex",
          "Fe1-xZnxPS3 magnon phonon coupling dilution Raman",
          "FePS3 FePSe3 solid solution anisotropy spin phonon coupling thesis patent",
          "FePS3 isotope sulfur 34 magnon phonon isotope engineering",
          "FePS3 isotope substitution phonon sulfur 34S thesis patent",
          "FePSe3 sulfur substitution magnon phonon anticrossing solid solution 2025 2026",
          "site:patents.google.com FePS3 isotope magnon phonon",
          "\"FePS3\" \"isotope\"",
          "\"FePS3\" \"34S\"",
          "\"FePS3\" \"isotopic\" magnon phonon",
          "\"FePS3\" isotope thesis patent magnon",
          "\"FePS3\" \"sulfur isotope\" magnon",
          "\"FePS3\" \"isotopically enriched\"",
          "\"FePS3\" \"32S\" \"34S\"",
          "\"FePS3\" isotope patent phonon sulfur"
        ],
        "remainingChecks": [
          "系统检索Scopus/Web of Science/INSPEC/ProQuest/CNKI及最新会议摘要，当前只使用公开网页与原始论文/机构仓储。",
          "检索CNIPA/WIPO/Espacenet及同位素磁性材料相关专利族/完整权利要求；Google Patents单一制备专利不足以作自由实施结论。",
          "阅读全文查阅Lopez 2026混阴离子博士论文及Mertens学位论文，查找同位素、质量无序、近Γ模与磁弹参数的等价实施。",
          "核实目标P₃振动中S位移权重、可达频移及端元晶体生长原料纯度；本文没有计算也没有合成。",
          "核对用户实际Raman/磁体/同位素质谱资源与样品预算；已有XRD不足以完成该实验链。"
        ],
        "priorArt": [
          {
            "title": "Temperature Evolution of Magnon-Polarons in the van der Waals Antiferromagnet FePS₃ (2610.40968v1)",
            "url": "https://arxiv.org/abs/2610.40968",
            "overlap": "今日实际精读母论文：温度调谐与三模拟合已做；不能把升温降低共振场当新方向。其商业晶体未提供同位素组成对照。",
            "access": "实际读取7页正文与源包内2页SI，含图3/4/5及S1；本轮沿用当日实读证据。"
          },
          {
            "title": "Understanding and tuning magnetism in layered Ising-type antiferromagnet FePSe3 for potential 2D magnet",
            "url": "https://arxiv.org/abs/2402.10155",
            "overlap": "已研究FeP(S,Se)₃与Fe/Mn取代及磁各向异性，排除“简单Se/Mn替换就是新材料”的提法。本候选保留元素化学组成，仅改变稳定同位素质量。",
            "access": "arXiv官方摘要及Wiley出版社页面相关正文段；没有本轮精读完整SI。"
          },
          {
            "title": "MODELING MAGNETIC STRUCTURE IN 2D VAN DER WAALS MATERIALS WITH NEUTRON DIFFRACTION — Mario Lopez, 2026",
            "url": "https://drum.lib.umd.edu/items/70a0d5b0-c356-4137-8cb5-8121b20a5a03",
            "overlap": "学位论文摘要已涉及FeP(S,Se)₃附加磁相/低自旋线索，说明配体替换同时改变结构磁态，不能当纯声子质量旋钮。",
            "access": "机构仓储摘要与元数据；341.96 MB论文全文未下载、章节未逐一查完。"
          },
          {
            "title": "Magneto-Raman Study of Magnon–Phonon Coupling in Two-Dimensional Ising Antiferromagnetic FePS3",
            "url": "https://pubs.acs.org/doi/10.1021/acs.jpclett.2c00023",
            "overlap": "2022年已在近共振激发下用≤9 T测磁振声子耦合；排除“普通9 T首次看到反交叉”及只换激光的创新叙述。",
            "access": "出版社搜索结果中的摘要及SI方法摘录；直接重开页面403，未宣称本轮取得正文授权。"
          },
          {
            "title": "Coherent detection of hidden spin–lattice coupling in a van der Waals antiferromagnet",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10041062/",
            "overlap": "原始研究已说明FePS₃自旋晶格耦合有模选择性、与八面体三角畸变有关；不能把“改任一声子都会同样改磁性”作为基础。本候选须先识别P₃真实振动本征矢及S参与度。",
            "access": "PMC公开正文中模选择性、畸变与声子讨论；未在此新设想阶段重做其计算。"
          },
          {
            "title": "Chirality selective magnon-phonon hybridization and magnon-induced chiral phonons in a layered zigzag antiferromagnet",
            "url": "https://www.nature.com/articles/s41467-023-39123-y",
            "overlap": "FePSe₃零场手性杂化已存在；本候选不声称获得新手性相或拓扑数，且FePS₃与FePSe₃模式对称性不能直接混用。",
            "access": "出版社页面Methods/相关讨论及公开预印本摘要线索，非本轮完整精读。"
          },
          {
            "title": "Ultrafast coherent lattice dynamics coupled to spins in the van der Waals antiferromagnet FePS3 — Fabian Mertens, 2023",
            "url": "https://eldorado.tu-dortmund.de/items/d4710d5a-7c38-49ad-8ea1-9df76ceb0f40",
            "overlap": "博士论文已研究FePS₃相干晶格与磁振杂化、9 T条件；不能将相干操纵或普通温变当新颖性。本次未见摘要中同位素成分对照，但不能替代全文查新。",
            "access": "机构仓储摘要与公开结论检索片段；完整学位论文未逐章检索。"
          },
          {
            "title": "CN121292529A — 一种FePS3的制备方法及电极材料",
            "url": "https://patents.google.com/patent/CN121292529A/zh",
            "overlap": "已披露FePS₃粉体合成及电极应用；非同位素磁振声子方案，但说明“合成FePS₃”不能当新材料独创。本次不复制其粉体工艺作为高质量单晶配方。",
            "access": "Google Patents公开文本/摘要与关联条目；非CNIPA/WIPO/各法域完整权利要求和专利族检索。"
          }
        ]
      },
      {
        "id": "mnte-depth-selective-balanced-zn-dilution",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 5,
        "title": "相同Zn面剂量的表层—深埋稀释对照：把MnTe表面磁记忆与体交错磁序分开",
        "material": "候选材料架构：NiAs型α-MnTe(0001)主体中嵌入α-(Mn1−xZnx)Te局域稀释层；优先试验x=0、0.01、0.03的设计值（未验证可合成），比较表面约2–3nm与深埋层；Zn总面剂量、总膜厚及最外Te终止保持匹配。不是新化学式声明。",
        "evidenceLevel": "研究假设；未合成、未计算形成能/交换参数/能带、未测量。Zn掺杂已有直接先例，精确深度/磁子晶层剖面尚待进一步查新；暂不立项或承诺新颖性。",
        "question": "今日MnTe自然表面有MCD回线和场冷记忆、同晶抛光后消失。如果把非磁Zn仅安排在表层相邻反平行Mn层、而把同面剂量Zn埋到光学权重较低的深层，能否在大致保留主体Néel序的同时定向改变表面少数自旋群，而不被体稀释、载流子和表面态变化混淆？",
        "prediction": "有条件的差分预测：若表层可稀释Mn缺陷群主导MCD磁滞/记忆，在α相、表面终止、载流子及光学权重完成校准后，表层Zn与深埋Zn应产生超出重复误差的不同MCD回线面积/场冷偏移响应，而主体磁序指标变化相对较小。若Mn子晶层不均衡稀释制造未补偿矩，单层偏置设计应比相邻反平行层均衡设计出现更强残余矩或不同回线；方向与数值未计算，不预言特定TN、消失温度或增强百分比。若只是载流子/折射率效应，信号将随Hall/椭偏校正而坍缩，深度差异不会保留。",
        "basis": "本期同晶抛光对照支持非稳健表面来源，但没有定位缺陷。Zn2+替代名义Mn2+可减少局域磁矩，形式同价不等于电子结构与实际空穴数不变：Zn还能改Mn空位/MnTe2杂相、交换键、应变及表面重构。既有体Zn-MnTe已经改变磁散射；已有终止层理论允许无缺陷表面AHE与Néel序锁定。因此候选真正需检验的是固定总剂量而重新安排深度与磁子晶层的因果差别，不是“加Zn后AHE变了”。相邻反平行层平均Zn占据相同只能减少平均子晶格不平衡；随机面内占据不保证精确旋转/平移对称性，需超胞构型和实际磁结构核对。",
        "difference": "排除三个已有/等价方向：均匀Zn非磁掺杂优化MnTe、MgMnTe合金、简单Te封帽改变AHE。保留的窄差别是：在同一α相与匹配Zn面剂量条件下，把Zn富集层从表面搬到深部，并比较相邻反平行Mn层的均衡/偏置占据，联合测MCD与主体磁序。它是待验证的空间缺陷架构，不是已获查新确认的新材料；如查到同等深度剖面对照或子晶层稀释研究，则合并为复现实验而撤回创新标签。",
        "feasibility": "用户已提供Rigaku Ultima IV仪器信息，可先用于明显杂相筛选；Flux等生长设备与可用路线尚待确认；常规粉末XRD无法独自证明2–3nm层或Zn的子晶层占位。真正实现候选需有Zn源与快门/生长监控的MBE或同等分层沉积合作、原位表面保护、XPS/深度分辨成分与截面STEM。主体磁序需温度依赖XMLD/共振散射等合作表征，不能用AHE反过来充当独立序参量。选200nm量级主体/深埋约100nm仅为控制光学权重的起始设计，不是已验证厚度；实际须椭偏/传输矩阵确定633nm深度灵敏度。",
        "risks": "α-(Mn,Zn)Te局域溶解度、相稳定和Zn偏析/扩散未核；NiAs/闪锌矿/纤锌矿竞争相、MnTe2及表面氧化均可制造假效应。小Zn比例仍可能断交换键并降低TN；随机替代可破坏理想交错磁对称性或生成未补偿自旋，反而增强MCD。Zn同价但可改变载流子与界面电势，Hall多通道拟合不能简单等同单一空穴密度。已有MBE薄膜在本期可能本来就无MCD回线，若基线信号不存在，不能把掺Zn后的阴性说成抑制成功。",
        "nextStep": "先做查新与可行性闸门：拿到2025 Zn-MnTe论文正文/SI及既有MnTe表面态研究细节，完成α相有限厚度含Zn/空位/氧化构型的形成能和磁对称性计算（尚未运行）；同时用未掺杂、拟采用的同一制备/封帽流程确认可重复MCD基线。仅两项都通过才值得制备深度剖面材料；无MBE/深度表征条件时先保留为合作候选，不直接改Flux配方宣称实现。",
        "plan": [
          "查清体Zn-MnTe前例的相、溶解度、真实Zn占位和浓度，排除把另一多型/杂相当作本方案。Mg分支只作排除先例，不并行立项。",
          "先计算固定Te终止、相同载流子边界下的表面Mn空位/间隙/反位及Zn_Mn组合；对上下磁子晶格均衡和不均衡构型分别检查净矩、交换与自旋空间群。检查形成能随Te化学势的变化，不凭化学价态认定稳定。",
          "建立未掺杂α-MnTe基线，验证自然/处理表面是否确有可重复633nm MCD回线和场冷偏移；重复空白处理、至少多次独立热循环与空间成像。",
          "通过相稳定闸门后制备等总Zn面剂量三组：顶部2–3nm局域层、主体深处局域层、均匀低浓度层；另设最邻近两反平行Mn层平均均衡/单侧偏置的子组。所有x、厚度和位置是设计变量，不是已成功参数。",
          "用深度成分/表面化学核对真实Zn位置及氧化，固定最外Te终止与封帽/去帽流程；对深埋组拟合光学传输权重，避免把看不见等同没有磁性。",
          "同片联合MCD温场历史、直流磁输运、表面磁矩和独立主体磁序表征；先做差分与误差分析，再讨论材料架构效应，不用单条AHE曲线验证交错磁序。"
        ],
        "controls": [
          "相同总Zn面剂量而不同深度，及同深度不同子晶层均衡度；未掺Zn经历相同温度、真空与封帽过程的假处理组。",
          "保持基底终止、α相比例、应变、总膜厚、Te终止和氧化程度一致；记录Zn引起的MnTe2变化作为独立解释。",
          "测实际Hall/电导与光学常数；在多通道或跳跃输运下，不把1/eRH直接当真实载流子浓度。条件允许可用静电门控作不改磁离子的载流子对照。",
          "MCD固定激光能量/功率/斑点、场冷方向、最大扫场和升降温历史；另用非磁光学权重/退偏校准排除反射率或粗糙度造成的假回线幅度变化。",
          "主体磁序使用独立XMLD/散射及温度依赖指标；不把TN轻微变化、零净磁矩或空间平均补偿当作完整交错磁带结构的证明。"
        ],
        "falsifiers": [
          "若未掺杂采用同一薄膜/表面工艺本就没有可重复MCD基线，暂停“选择稀释抑制表面MCD”命题，不用零对零声称成功。",
          "若Zn产生可辨相分离、多型转变、明显TN/磁序坍塌或无法控制深度扩散，停止该配方的表面—体分离解释，先解决相稳定/扩散。",
          "若表层/深埋响应差异经真实Zn剂量、载流子、光学穿透和粗糙度校正后落在重复误差内，则否定可分辨的深度选择优势。",
          "若MCD变化完全由净未补偿矩、表面氧化或MnTe2/杂磁变化解释，而主体序并未保留，则不再称其为“保留交错磁性而过滤表面磁记忆”的材料。",
          "若与先例全面核对发现等价Zn深度/子晶层剖面已经完成，撤回创新候选，保留为有价值复现方案；专利未查全前不声称可自由实施。"
        ],
        "queries": [
          "MnTe Zn Mg substitution altermagnetism surface defects doping",
          "Mn1-xZnxTe magnetic phase transition epitaxial",
          "MnTe Mg substitution surface Hall effect defects",
          "MnTe surface passivation defects altermagnetism patent",
          "\"MnTe\" \"Zn\" \"doping\" altermagnetic",
          "\"MnTe\" \"magnesium\" hexagonal dilute",
          "\"MnTe\" \"Zn\" \"delta\" surface doping",
          "site:patents.google.com \"MnTe\" \"altermagnetic\"",
          "\"Zn-doped MnTe\" magnetic mobility",
          "\"MnTe\" \"delta-doping\" OR \"delta doping\" altermagnet",
          "\"MnTe\" \"thesis\" surface magnetic doping",
          "site:patents.google.com/patent \"altermagnetic\" \"manganese telluride\"",
          "\"MnTe\" \"delta\" \"Zn\" magnetic",
          "site:patents.google.com \"MnTe\" \"surface\" magnetic semiconductor"
        ],
        "remainingChecks": [
          "补读Small 2025 Zn-MnTe正文/SI，确认晶型、磁行为及是否已有表面/分层掺杂；目前仅官方摘要证据。",
          "全面检索Mn-rich (Mn,Zn)Te与旧II–VI超晶格/δ掺杂文献；本轮只找到ZnTe/MnTe历史异质结构线索，尚未完成引文链和早期学位论文追溯。",
          "2508.19969v3主要Te位替代与Mn位Fe对称性结果不能代替Zn_Mn表面超胞；需实际计算并核实合理U、SOC、构型平均与有限厚度收敛。",
          "补查CN118434264A、JP4915765B2的完整权利要求和专利族，另查Espacenet/WIPO/CNIPA；本轮仅公开检索与局部描述，不是法律查新。",
          "学位论文仅核对库中摘要/部分章节线索；未覆盖所有语言、未公开论文和未发表研究。",
          "确认目标表面磁记忆对应的具体缺陷及非磁Zn是否进入该位点；未鉴定前不设定必然单调抑制，也不预测新TN、带隙或磁矩数值。"
        ],
        "priorArt": [
          {
            "title": "Spontaneous Circular Dichroism and Memory Effect from Surface Defects in Altermagnetic MnTe, arXiv:2610.41797v1",
            "url": "https://arxiv.org/abs/2610.41797v1",
            "overlap": "本期来源：同一Flux晶体抛光后MCD磁滞消失，场冷可改变回线偏移；没有Zn深度剖面材料。其缺陷种类与第二自旋群尚未鉴定。",
            "access": "本期实际读取8页公开稿正文、生长与测量方法、图1–3；未附独立SI。"
          },
          {
            "title": "Magnetic Frameworks and Non-Magnetic Dopants: A Novel Strategy for Enhancing Thermoelectric Efficiency in Manganese Telluride, Small 21 e2411481 (2025)",
            "url": "https://doi.org/10.1002/smll.202411481",
            "overlap": "Zn非磁稀释MnTe已做，涉及自旋无序散射、迁移率和MnTe2杂相；故不能把Mn1-xZnxTe组成或降低自旋散射当作新意。",
            "access": "核对官方PubMed40364474题名/DOI/摘要；出版社主文未取得，未核Zn完整浓度/制备与深度分布。"
          },
          {
            "title": "Unlocking Doping Effects on Altermagnetism in MnTe: Emergence of Quasi-altermagnetism, arXiv:2508.19969v3",
            "url": "https://arxiv.org/abs/2508.19969v3",
            "overlap": "Te位Se/I/Sb及成对替代的对称性分类已有；附录还有Mn位Fe。配对、同价或总磁矩补偿并不自动确保理想交错磁对称性。普通成对掺杂构思须排除。",
            "access": "实际读取公开HTML III.2–III.6及Mn位Fe附录相关段；未重新运行任何计算。主要已算替代元素不含本候选Zn表层/深埋剖面对照。"
          },
          {
            "title": "Emergent anomalous Hall effect from surface states in altermagnetic MnTe thin films, Phys. Rev. B 114, 065304 (2026)",
            "url": "https://doi.org/10.1103/5d3f-y218",
            "overlap": "表面终止及Te封帽/InP界面调节AHE已有直接理论；不能把封帽改变AHE符号当作新发现。表面AHE也可与体Néel序锁定，不等于缺陷杂磁。",
            "access": "官方APS摘要及书目信息；主文未读取。"
          },
          {
            "title": "Surface-State-Driven Anomalous Hall Effect in Altermagnetic MnTe Films, arXiv:2602.09363",
            "url": "https://arxiv.org/abs/2602.09363",
            "overlap": "实际薄膜表面态AHE已有工作；不能用MCD阴性或表层工程直接否定其输运结论。",
            "access": "核对官方arXiv题名/摘要，正文未逐图读取。"
          },
          {
            "title": "Zinc-blende Mg1−xMnxTe — a new diluted magnetic semiconductor system, J. Crystal Growth 184–185, 976–979 (1998)",
            "url": "https://doi.org/10.1016/S0022-0248(98)80203-0",
            "overlap": "MgMnTe合金和MBE早已有；其锌闪锌矿相及磁行为不能直接移植到NiAs型α-MnTe。本候选不选Mg，避免借已有另一多型称新交错磁体。",
            "access": "出版社摘要核对，全文未读取。"
          },
          {
            "title": "Programmable Phase Selection between Altermagnetic and Noncentrosymmetric Polymorphs of MnTe on InP via Molecular Beam Epitaxy",
            "url": "https://doi.org/10.1021/acsami.5c14582",
            "overlap": "InP(111)终止选择α/β-MnTe已有；相稳定性与基底终止必须固定，不能仅凭名义配方当α相。",
            "access": "ORNL官方机构书目与摘要，主文未逐图读取。"
          },
          {
            "title": "Study of optical response of MnTe — Alžběta Knoblochová, Masaryk University bachelor thesis (2026)",
            "url": "https://theses.cz/id/ajhvgi/",
            "overlap": "MnTe光学分析中表面氧化层建模已有学位论文线索，光学权重变化不是本候选独占解释。",
            "access": "公开学位库题名、摘要、提交信息；未读学位论文全文。"
          },
          {
            "title": "Control of the magnetic order in compensated collinear magnetic materials for spintronics — Jan Zubáč, Charles University thesis",
            "url": "https://dspace.cuni.cz/handle/20.500.11956/207448?locale-attribute=en",
            "overlap": "MnTe场控AHE/ADMR已有学位研究，不能把单纯加测场历史或角依赖宣称新方向。",
            "access": "机构库摘要及公开评审线索；未通读论文正文/附录。"
          },
          {
            "title": "JP4915765B2 — Ferromagnetic semiconductor exchange coupling film",
            "url": "https://patents.google.com/patent/JP4915765B2/en",
            "overlap": "含MnTe的磁性半导体交换耦合层与霍尔读出已有专利线索，层状磁性界面并非无前例；与本候选Zn深度剖面并非直接等价。",
            "access": "核对公开专利描述相关段和书目信息，未做完整权利要求/专利族/法律状态审查。"
          },
          {
            "title": "CN118434264A — Application of interlaced magnetic material, magnetoresistance device and electronic device comprising the same",
            "url": "https://patents.google.com/patent/CN118434264A/en",
            "overlap": "交错磁材料自旋过滤与磁阻器件已有广泛专利披露；本方案不声称相关器件无专利。",
            "access": "公开专利摘要与描述开头；未逐项权利要求映射，不给自由实施结论。"
          }
        ]
      },
      {
        "id": "csco-fixed-composition-halide-site-correlations",
        "status": "needs-review",
        "kind": "material",
        "paperIndex": 2,
        "title": "待查新：固定混卤总量，比较桥位富集与桥位回避结构的交换曲率",
        "material": "拟设计同一实测总组成Cs2CoBr3.8Cl0.2的两种短程占据结构：Cl在主链Co–X–X–Co交换桥附近富集(A)，与Cl回避该桥位(B)。名义Cl=0.2仅是首轮试验网格点，不是已确认新化合物或最优组分。",
        "evidenceLevel": "物理出发点为本期实读Cs2CoBr4磁弹实验；混卤家族和位点选择已有直接先例。本候选结构未制得、未作DFT/声子/交换计算；创新性仍待博士论文和会议后续成果核查，暂不建议据此立项。",
        "question": "在化学总量、平均晶胞和磁化能标尽量匹配时，能否通过卤素位点对关联而非更多掺杂，独立改变主交换对链向形变的曲率与斜率之比？",
        "prediction": "条件性预测：若A/B可以在相同实测总组成、相同结构类型下获得，并且Cl确实不同程度进入J4相关桥位，则磁致伸缩对磁化的比例斜率与c22声速对同一磁化的响应不必按同一个比例缩放；无量纲场、温度匹配后，声速—伸长关系可能出现可重复分离。若只有磁相边界整体平移、两类曲线经单一能标缩放即重合，则该“曲率/斜率独立设计”假说失败。此处不预测符号、幅度或临界温度。",
        "basis": "实读原文在纯Br端元中指出，链向伸长更直接约束J4对单轴压力的一阶导数，而声速包含交换的二阶形变导数与交换易感贡献。卤素改变Co局部配位、X–X接触与键角，原则上可同时作用于交换、晶场和其导数，但不存在“换Cl只改变某一个参数”的保证。已知Co混卤位点偏好提供结构调控线索，也构成主要先例冲突。",
        "difference": "区别限定在“固定化学总量下可分辨的位点对关联结构”及“曲率/斜率解耦”的联合检验。Cs2CoCl4、Cs2CoBr4、Cs2CoCl4-xBrx的存在、位点选择、普通混卤相图与磁致伸缩都已被先例覆盖，不是本候选的创新点。当前限定检索未核实A/B结构加这一联合检验的直接等价报道，但全文查新尚不充分。",
        "feasibility": "先以结构和小超胞交换导数计算筛选可否存在可区分A/B，不先承诺退火可任意冻结卤位分布。若仅一个平衡占据态可实现，应停止该材料设计路线。用户现有常规XRD可筛杂相，但占据与短程对关联往往需单晶衍射、异常散射或总散射/PDF合作；量化磁弹需稀释温区、同轴磁化/膨胀/超声条件，现有设备未确认。",
        "risks": "最主要替代解释是随机键无序、Cl/Br分凝、微裂纹、晶体结构或对称性改变、弹性常数改变以及Co单离子各向异性/高能双重态混合，而非主交换曲率变化。混卤会让单J4近似更差；仅凭声速和长度两条曲线通常不能唯一反演所有交换导数。固定总组成不等于固定磁Hamiltonian。",
        "nextStep": "先补读Breunig论文第5章并追查DPG2020团队后续论文/数据；若等价固定组分位点结构和联合磁弹分析已做，移入排除记录。若未被覆盖，再做结构可达性与参数可辨识性小规模筛选。",
        "plan": [
          "查新闸门：阅读2015博士论文第151–164页的占据、制备及热力学数据，并检索ThomasLeich/Brüning/Breunig/Lorenz后续论文和学位成果，不能仅凭标题无命中判断新颖。",
          "结构闸门：在Pnma父结构相同总Cl计数的超胞中枚举主链桥附近与非桥附近的占据/对关联；计算前明确这只是候选模型，不是已证明可合成亚稳结构。",
          "计算闸门：对可比较配置在小正负b轴应变下计算或合作提取交换和单离子各向异性，检验一阶斜率、二阶曲率是否在误差内可独立区分；必须检验磁构型/泛函/超胞和应变步长敏感性。",
          "若结构可达性与查新均通过，才小批比较不同生长/热历史，使用实测组成及卤位占据筛样，匹配晶向、裂纹、尺寸及结构类型；不要预设溶液法或Bridgman必能获得A/B。",
          "对合格同组分A/B与纯Br基准同温测M(H)、ΔLb/Lb和c22(H)，剔除装夹/扫场加热后作无量纲能标与声速—伸长交叉图；加入独立弹性/谱学约束，避免把交换易感与曲率混为一项。"
        ],
        "controls": [
          "纯Cs2CoBr4重复样作为方法基准；同总Cl实测值但不同短程占据的重复批次，以及热历史相同而组成不同的对照。",
          "单晶占据精修与元素总量分别测；同时报告残差、Cl/Br相关参数可辨识性和分凝剖面，不用名义投料代替实测组成。",
          "室温至低温结构相同、无新超结构或结构相变的对照；必要时将结构不同样单独归类，不能声称固定结构下交换曲率解耦。",
          "同片/同温/同场向与相同扫描历史的磁化、磁致伸缩和超声；分别测弹性背景、衰减及压力/应变依赖；用谱学限制各向异性改变。"
        ],
        "falsifiers": [
          "完整先例核查发现等价固定组分占据结构设计及曲率/斜率联合检验已有直接报道：停止创新声明，转为复现或改题。",
          "在组成误差范围和结构精修置信区间内无法得到可重复区分的A/B占据态：停止以该结构自由度设计材料。",
          "新相、分凝、无序散射或裂纹即可解释差异，且独立测量不能排除：不能把差异归因于主交换曲率。",
          "归一化后A/B声速—伸长关系在实验误差内重合，或差异仅来自磁场/温度尺度平移：否定独立曲率调控的预测。",
          "多交换/各向异性模型参数不可辨识且增加独立约束仍无改善：停止报告唯一J4导数数值，保留现象描述。"
        ],
        "queries": [
          "Cs2CoCl4 Cs2CoBr4 mixed halide exchange anisotropy crystal",
          "Cs2CoCl4-xBrx crystal magnetic mixed",
          "Cs2CoBr4 pressure magnetoelastic exchange striction Cl substitution",
          "\"Cs2CoCl4-xBrx\" magnetostriction",
          "\"Cs2CoCl\" \"Br\" site selective Breunig dissertation",
          "\"Cs2CoCl4-xBrx\" \"order\" curvature ultrasound",
          "\"Cs2CoBr4\" \"halide\" thesis site occupancy",
          "\"Cs2CoBr4\" \"site-selective\"",
          "site:patents.google.com \"Cs2Co\" bromide chloride magnetic",
          "site:patents.google.com/patent/ \"Cs2CoBr4\"",
          "site:patents.google.com \"Cs2CoCl4\" magnetostriction"
        ],
        "remainingChecks": [
          "2015博士论文第5章及其未发表数据、2020会议海报/后续文章尚未完整读取。",
          "专利只做网页索引线索检索，相关权利要求、专利族与非英语异名未穷尽；不能声明没有专利先例。",
          "A/B占据态是否热力学稳定、可动力学冻结、可在相同平均组成下实现均未计算或实验确认。",
          "用户稀释制冷、磁弹/超声、异常散射/总散射与多参考谱学设备可用性未核实。",
          "位点/应变/磁耦合的可辨识性和浓度依赖需先评估；名义0.2不是优化结果。"
        ],
        "priorArt": [
          {
            "title": "Counting kinks and magnons with the lattice: magnetoelastic effects in Cs2CoBr4",
            "url": "https://arxiv.org/abs/2610.41619v1",
            "overlap": "本期实读原始实验。链向磁致伸缩及超声分开约束交换对形变的一阶与二阶敏感性；单J4模型有边界。不能把它已做的纯端元测量当新设想。",
            "access": "全文13页，正文Methods/Discussion及图7、13实际读过；本次新方向未计算。"
          },
          {
            "title": "Thermodynamics of the Spin-Chain Compounds Cs2CoCl4 and Cu(C4H4N2)(NO3)2 — Oliver Breunig, PhD thesis, Universität zu Köln (2015)",
            "url": "https://kups.ub.uni-koeln.de/6256/",
            "overlap": "直接先例：博士论文含Cs2CoCl4-xBrx混卤、结构与热力学，并指出位点选择掺杂。普通Cl/Br替换、位点偏好本身均不是新材料创新。",
            "access": "机构仓储元数据/摘要及官方PDF索引中的第5章目录、引言可核；PDF直接web打开超时，第151–164页未逐页精读，必须补查。"
          },
          {
            "title": "Magnetic properties of spin chain materials Cs2Co(Cl/Br)4 — DPG Dresden 2020, TT65.30",
            "url": "https://www.dpg-verhandlungen.de/year/2020/conference/dresden/static/tt.pdf",
            "overlap": "直接会议先例：混卤系列已用比热、磁热效应、热膨胀、磁化和磁致伸缩研究。混卤后重画磁相图或只量伸缩不能声称新方向。",
            "access": "DPG官方程序PDF的索引摘要可读；独立贡献网页不可访问，完整海报及后续论文链未核。"
          },
          {
            "title": "The spin-1/2 XXZ chain system Cs2CoCl4 in a transverse magnetic field",
            "url": "https://arxiv.org/abs/1307.2870",
            "overlap": "Cl端元已知；高晶场态及有效各向异性处理重要，不可把端元或简单各向异性改变当新材料。",
            "access": "arXiv官方摘要、作者及版本元数据核查；本次未全文复读。"
          },
          {
            "title": "Low-temperature ordered phases of the spin-1/2 XXZ chain system Cs2CoCl4",
            "url": "https://arxiv.org/abs/1412.2988",
            "overlap": "Cl端元已有低温相图、膨胀和磁致伸缩，常规边界/相变研究已覆盖。",
            "access": "arXiv官方题名作者/元数据及作者机构出版列表核查；本次未全文复读。"
          },
          {
            "title": "The stable phases of the Cs2CuCl4-xBrx mixed systems",
            "url": "https://arxiv.org/abs/1103.0139",
            "overlap": "Cu姐妹系统已显示生长条件会改变结构类型及卤位占据；是结构相变伪装成新磁物性的具体警示，不是Co体系可照搬的制备法。",
            "access": "官方arXiv摘要/元数据；未全文精读。"
          },
          {
            "title": "Magnetic phase diagram of the triangular antiferromagnetic Cs2CuCl4-xBrx mixed system",
            "url": "https://arxiv.org/abs/1910.12248",
            "overlap": "姐妹系统混卤、位点偏好与磁序相区均已有研究；不能用Cu的已知结论替代Co候选的实测证明。",
            "access": "arXiv官方摘要/元数据检索；未全文复读。"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "LuNb6Sn6用Kerr、μSR或STM追踪时间反演破缺",
        "url": "https://arxiv.org/abs/2610.41409",
        "reason": "作者正文已明确建议，本站不作为新方向。"
      },
      {
        "title": "FeP(S,Se)₃普通配体替换",
        "url": "https://arxiv.org/abs/2402.10155",
        "reason": "已有直接合金研究；不把简单Se替换和常规磁性表征当作新材料方向。"
      },
      {
        "title": "Zn稀释MnTe",
        "url": "https://doi.org/10.1002/smll.202411481",
        "reason": "已有Zn合金与输运研究；本候选仅讨论需独立核查的深度/磁子晶层分布因果设计。"
      },
      {
        "title": "Cs₂CoCl₄₋ₓBrₓ混卤系列",
        "url": "https://kups.ub.uni-koeln.de/6256/",
        "reason": "博士论文及会议已研究混卤、占位和磁弹；只改变Cl/Br比例不能称新方向。"
      }
    ]
  },
  {
    "date": "2026-11-01",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-01",
    "scope": "依据本期实读材料核对作者已列未来工作和最近邻研究，现有证据不足以确认全新课题，不强行产出候选。",
    "limitations": [
      "未合成、未计算、未测量新候选；专利家族及学位全文覆盖不足。",
      "检索式：thermal laser niobium substrate rotation；SrMnO3 La0.7Sr0.3MnO3 spin glass exchange bias patent thesis；相应出版社DOI与作者稿。",
      "Caltech Catherall2026学位论文线索已见，尚未精读全部论文；patents.google.com定向查询未形成完整检索，不能声称无专利。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "热激光蒸发的衬底旋转/加热及氮化物扩展",
        "url": "https://arxiv.org/abs/2610.38070",
        "reason": "本期作者Discussion已经明确提出；不是本站首次提出。"
      },
      {
        "title": "锰氧化物界面自旋玻璃与交换偏置",
        "url": "https://doi.org/10.1103/PhysRevB.87.054428",
        "reason": "2013年直接相关先例存在，不能把追加常规表征包装成新方向。"
      }
    ]
  },
  {
    "date": "2026-10-31",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-31",
    "scope": "依据本期实读材料核对作者已列未来工作和最近邻研究，现有证据不足以确认全新课题，不强行产出候选。",
    "limitations": [
      "未合成、未计算、未测量新候选；专利家族及学位全文覆盖不足。",
      "检索式：thermal laser niobium substrate rotation；SrMnO3 La0.7Sr0.3MnO3 spin glass exchange bias patent thesis；相应出版社DOI与作者稿。",
      "Caltech Catherall2026学位论文线索已见，尚未精读全部论文；patents.google.com定向查询未形成完整检索，不能声称无专利。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "热激光蒸发的衬底旋转/加热及氮化物扩展",
        "url": "https://arxiv.org/abs/2610.38070",
        "reason": "本期作者Discussion已经明确提出；不是本站首次提出。"
      },
      {
        "title": "锰氧化物界面自旋玻璃与交换偏置",
        "url": "https://doi.org/10.1103/PhysRevB.87.054428",
        "reason": "2013年直接相关先例存在，不能把追加常规表征包装成新方向。"
      }
    ]
  },
  {
    "date": "2026-10-30",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-30",
    "scope": "针对实际读过的DyPtBi/NiCo₂O₄做有界查新；详见逐来源审计内noveltyAudit。未完成全面专利/学位正文覆盖，不推出新颖性已确认的新课题。",
    "limitations": [
      "未合成、未计算、未测量新候选。",
      "限定检索未检出也不代表全球无人做过；本期0条通过立项门槛。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "DyPtBi应力选畴、撤载记忆及外延应变拓扑",
        "url": "https://doi.org/10.1103/l8fh-cgq7",
        "reason": "作者已做应力控畴及记忆，并提出相关展望；细化操作顺序不自动带来新颖性，学位全文查新未覆盖。"
      },
      {
        "title": "CrSBr侧接触或上下不对称接触测试",
        "url": "https://arxiv.org/abs/2610.40423",
        "reason": "本期作者Discussion已提出，不作为本站首次构想。"
      }
    ]
  },
  {
    "date": "2026-10-29",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-29",
    "scope": "本期逐篇核对作者既有展望与复现建议；没有新合成、计算或测量，系统专利/学位论文查新未完成，候选不立项。",
    "limitations": [
      "不保证以前无人做过。",
      "正文访问与版本缺口仍在，不能从常规追加表征推出新颖性。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "NiPS₃应变下低能Raman和磁激子联合测量",
        "url": "https://doi.org/10.1038/s41467-026-78381-4",
        "reason": "作者Discussion已提出，不能包装为本站独创新方向。"
      },
      {
        "title": "Mn₅Si₃侧壁接触提高自旋注入成品率",
        "url": "https://doi.org/10.1038/s41586-026-11227-7",
        "reason": "正式SI已有直接清洗/阻断对照，是复现路线，不是未见报道的新研究。"
      }
    ]
  },
  {
    "date": "2026-10-28",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-28",
    "scope": "基于本期9篇实际读过的主文检验后续建议的边界；没有合成/计算/测量新候选，未完成专利及学位论文系统查新，不输出伪创新。",
    "limitations": [
      "未完成系统查新，不能保证以前无人做过。",
      "文中复现及排假建议不自动算全新研究方向；历史设想保留。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "LaNiGa2局域堆垛与配对关联",
        "url": "https://arxiv.org/abs/2610.37366",
        "reason": "作者已明确讨论局域结构与电子/超导性质关系，缺少新颖性证据，不作为本站全新课题。"
      },
      {
        "title": "UTe2高场涡旋成像验证FFLO",
        "url": "https://arxiv.org/abs/2610.36332",
        "reason": "作者已提出直接成像需求，且本站未完成专利/学位论文查新。"
      },
      {
        "title": "CoTa3S6电流写入反铁磁畴",
        "url": "https://arxiv.org/abs/2610.37003",
        "reason": "作者结论已提出该展望；未测写入阈值与效率，不能声称已实现或前人未做。"
      }
    ]
  },
  {
    "date": "2026-10-27",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-27",
    "scope": "基于本期实际阅读的10篇正文核对作者已完成和已提出方向；未完成跨数据库、专利和学位论文系统查新，暂无达到新颖性最低证据门槛的新候选。",
    "limitations": [
      "没有合成、运行DFT或做测量；所有下一步为建议。",
      "未完成专利/学位论文核查，不保证以前无人做过。",
      "研究设想不计入论文或精读数，历史候选保持不变。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "Ta痕量氧与界面微波损耗的关联",
        "url": "https://arxiv.org/abs/2610.35768",
        "reason": "作者讨论已提出界面取向/器件损耗检验，不能包装为本站全新方向。"
      },
      {
        "title": "MnTe表面位错网络的局域能级调控",
        "url": "https://arxiv.org/abs/2610.35236",
        "reason": "作者已报告位错附近能隙变化并讨论纳米结构用途，进一步测量不是未经报道的新颖性证明。"
      },
      {
        "title": "FPI的铁电回线和小样本模型验证",
        "url": "https://doi.org/10.1038/s41467-026-78928-5",
        "reason": "作者已合成并做开关/留一验证；改一个间隔分子或补常规表征不足以证明新方向。"
      }
    ]
  },
  {
    "date": "2026-10-26",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-26",
    "scope": "根据本期实读9篇核对作者已有方案；本轮未完成专利/学位论文/近邻体系的完整查新，不发布声称无人做过的新候选。",
    "limitations": [
      "未合成、未测量、未运行本站DFT/声子/MC或精修；数值均来自文献或明确标注的原创重绘。",
      "没有候选达到查新门槛，研究设想0，不计入论文目录。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "Yb→Eu同构体、盖层迁移离子、SiC生长掺氧/激光造空位等直接延伸",
        "url": "https://arxiv.org/abs/2610.32524",
        "reason": "这些已在对应作者正文中提出；普通后续对照不当新方向，未完成专利/学位论文查新。"
      }
    ]
  },
  {
    "date": "2026-10-25",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-25",
    "scope": "以2026-10-25本期实际读过的主文、Methods及标注范围的SI为依据，核对文中已有/作者已建议工作：受主促进析出、MoTe₂位移场有限动量、Sr₂RuO₄畴壁器件、单原子脉冲核操控、FGT厚度耦合、Re基卤化物替位。尚未完整检索所有专利权利要求与学位论文，不能声称以前无人做过。",
    "limitations": [
      "没有候选达到完整查新门槛，本期不新增研究设想；不计入论文数。",
      "未合成、未测量、未运行新DFT/声子/微磁；参数来自本文而非本站计算。",
      "未检出直接报道不等于不存在；普通复核或本文作者未来工作不包装成首创。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "照搬本篇作者的参数调控或材料家族扩展",
        "url": "https://doi.org/10.1038/s41467-026-79271-5",
        "reason": "对应论文已提出或已实现；未完成最近邻专利/学位论文查新，暂不建议以首创方向立项。"
      }
    ]
  },
  {
    "date": "2026-10-24",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-25",
    "scope": "以2026-10-24本期实际读过的主文、Methods及标注范围的SI为依据，核对文中已有/作者已建议工作：受主促进析出、MoTe₂位移场有限动量、Sr₂RuO₄畴壁器件、单原子脉冲核操控、FGT厚度耦合、Re基卤化物替位。尚未完整检索所有专利权利要求与学位论文，不能声称以前无人做过。",
    "limitations": [
      "没有候选达到完整查新门槛，本期不新增研究设想；不计入论文数。",
      "未合成、未测量、未运行新DFT/声子/微磁；参数来自本文而非本站计算。",
      "未检出直接报道不等于不存在；普通复核或本文作者未来工作不包装成首创。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "照搬本篇作者的参数调控或材料家族扩展",
        "url": "https://doi.org/10.1038/s41467-026-78473-1",
        "reason": "对应论文已提出或已实现；未完成最近邻专利/学位论文查新，暂不建议以首创方向立项。"
      }
    ]
  },
  {
    "date": "2026-10-23",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-23",
    "scope": "以本期实际阅读的期刊和预印本主文、Methods及可得SI为依据；核对文中已有工作、空位有序PtTe₁.₇₅、Ni–Mn–Ga成分与热历史、磁性杂散场超导二极管及有机钙钛矿溶剂工程。此次未完成专利权利要求、完整学位论文和所有等价材料/应力路径查新，因此不新增已获新颖性确认的候选。",
    "limitations": [
      "未合成、未测量、未执行新的DFT/声子/动力学计算；不预测未经计算的稳定性、Tc或带隙。",
      "复现建议和本文作者已提出的未来工作不冒充新方向；未检出不等于不存在。",
      "没有候选达到充分查新门槛；本期研究设想0项，不计论文数。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "空位有序诱导二维拓扑物性",
        "url": "https://doi.org/10.1038/s43246-026-01365-w",
        "reason": "本篇与其引用PtTe₁.₇₅已有等价思路；密度和宿主替换不足以声称首次。"
      },
      {
        "title": "电场调控石墨烯/FGT界面磁性",
        "url": "https://doi.org/10.1038/s41467-026-78016-8",
        "reason": "本篇已经实施针尖门控；外栅复核是机制检验，不等于全新材料预测。"
      },
      {
        "title": "Ni–Mn–Ga成分梯度与退火调相变",
        "url": "https://arxiv.org/abs/2610.31206v1",
        "reason": "本期已完成的实验；e/a空档加密需要查新，不能当首次提出。"
      }
    ]
  },
  {
    "date": "2026-10-21",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-21",
    "scope": "2026-10-21：基于本期实际读过的五篇主文及四篇附录；查新式为boron arsenide Delmont patent MBE、Na3Co2SbO6 strain thesis、parametric Rietveld refinement Stinton Evans 2007、PEA PbI4 interlayer excitons strain patent。核对UCSB课题组官方研究页、德累斯顿Qucosa学位论文目录、IUCr原始论文及本期参考文献。公开网页与预印本范围；未完成专利全文/权利要求、全部学位论文和非英语同义检索。",
    "limitations": [
      "未合成、未计算、未测量任何新材料候选，不预报Tc、带隙、声子或稳定性。",
      "未达到充分查新门槛，今日不新增研究设想；复现建议不冒称创新。",
      "未查到不能证明以前无人做过；BAs作者已声明美国临时专利但未给号码，专利覆盖尤其不完整。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "BAs在GaAs上的低温气源MBE集成",
        "url": "https://arxiv.org/abs/2610.27460v1",
        "reason": "本期已完成的研究且作者声明临时专利；UCSB官方研究页已有同方向，不能当新材料预测。"
      },
      {
        "title": "应变/压力调控Na₃Co₂SbO₆接近Kitaev相",
        "url": "https://arxiv.org/abs/2002.05441",
        "reason": "2020预印本已有理论建议，2025德累斯顿DFT-based microscopic magnetic modeling of cobalt quantum spin liquid candidates学位论文亦有应变研究；本期更已实验选畴。"
      },
      {
        "title": "用共享演化模型约束一系列XRD精修",
        "url": "https://doi.org/10.1107/S0021889806043275",
        "reason": "Stinton/Evans 2007已有参数化Rietveld；本期diffPXRD是新实现与验证，不是本站首次提出。"
      },
      {
        "title": "以温度、应变或时间分辨检验(PEA)₂PbI₄层间激子",
        "url": "https://arxiv.org/abs/2604.19327v1",
        "reason": "已是公开稿结尾明确未来工作；未查全等价先前实验，暂不建议作为新颖性立项。"
      }
    ]
  },
  {
    "date": "2026-10-20",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-20",
    "scope": "基于今日两篇实际阅读的正文/SI与参考文献；检索MgB2 Lindhard continuum RIXS、WS2 high harmonic temperature dephasing、完整题名及作者学位论文线索。核对2025 MRS官方会议记录、Research Square正式预印本元数据与公开学位论文目录线索。专利及所有等价材料体系尚未系统查全。",
    "limitations": [
      "未合成、未计算、未测量任何新材料候选；普通复现建议不计为研究创新。",
      "官网/数据库检索未覆盖全部专利、学位论文或非英语资料；不能保证以前无人做过。",
      "今日无达到最低新颖性证据标准的候选；保留排除记录而不凑方向。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "MgB₂的低q、偏振分辨RIXS探测Lindhard连续谱",
        "url": "https://doi.org/10.1038/s41467-026-78503-y",
        "reason": "正是本期完成的研究；2025 MRS官方会议还已有同题线索，不能重新当新预测。"
      },
      {
        "title": "降温延长WS₂强场相干并提高HHG产额",
        "url": "https://doi.org/10.1038/s41467-026-78716-1",
        "reason": "正文图4c与SI S6已有20 K计算，讨论还引用已有硅温变实验；同作者学位论文也有相关章节线索，不属于本网站独立发现。"
      },
      {
        "title": "堆叠/应变调控WS₂谐波以规避退相干",
        "url": "https://doi.org/10.1515/nanoph-2022-0595",
        "reason": "已有人工堆叠WS₂高次谐波正式论文；未经进一步机制与等价研究查新，不能用常规调参宣称首创。"
      }
    ]
  },
  {
    "date": "2026-10-19",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-19",
    "scope": "本期已读正文/SI与参考文献、精确题名及CoNb4Se8 termination、In2Bi surface superconductivity、Fe Se sequential intercalation graphene SiC、ErFeO3 crystal field phonon coupling检索；未完成专利/学位论文及所有等价工作的系统查新。",
    "limitations": [
      "没有合成、计算或测量任何新候选。",
      "本期普通复现与质量控制建议不冒充未经研究的新材料路线。",
      "查新覆盖不足，暂无达到最低新颖性标准的立项候选。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "In₂Bi表面拓扑超导验证",
        "url": "https://arxiv.org/abs/2610.22917v1",
        "reason": "本稿结论及已引用表面态文献已明确建议，不能当本网站首创。"
      },
      {
        "title": "CoNb₄Se₈终止面分辨ARPES",
        "url": "https://arxiv.org/abs/2610.23375v1",
        "reason": "就是本期论文完成的工作；下一步重复劈裂是复现设计而非新方向。"
      },
      {
        "title": "石墨烯下顺序Fe/Se插层制FeSe",
        "url": "https://arxiv.org/abs/2610.23728v1",
        "reason": "作者已直接尝试并报告失败，不能忽略原有负结果包装新设想。"
      },
      {
        "title": "ErFeO₃晶场—声子混成及Dicke协同性",
        "url": "https://arxiv.org/abs/2511.18862",
        "reason": "查新已见2025年同材料magneto-Raman协同性预印本线索；本轮只核对其官方题名/摘要，未精读全文，不计入本期收录。不能把增加Raman写成全新方向。"
      }
    ]
  },
  {
    "date": "2026-10-18",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-18",
    "scope": "2026-10-18；限本期实际读过的Fe₃₋ₓCrₓSe₄、CsCr₃Sb₅、Tb₂Ir₂O₇主文/扩展方法及其最近邻文献、历史简报与精确题名检索。没有完成专利、学位论文与所有等价工作查新。",
    "limitations": [
      "未合成、未计算、未测量任何新候选。",
      "查新不充分，没有达到最低新颖性证据的立项候选；不声称无人做过。",
      "GaN只有摘要，不能依据未核实Methods提出新工艺。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "Fe–Cr–Se团簇的小角中子检验及退火调控",
        "url": "https://doi.org/10.1103/xtc1-jh14",
        "reason": "主文已直接建议SANS并讨论此前热处理实验；不能当本网站首次方向。"
      },
      {
        "title": "CsCr₃Sb₅压力下自旋涨落与超导配对",
        "url": "https://doi.org/10.1103/2pky-pm78",
        "reason": "正文结论与其既有高压超导引用已经讨论；本轮未完成更广泛专利/学位论文查新。"
      },
      {
        "title": "Tb₂Ir₂O₇显式Tb–Ir耦合与超越平均场",
        "url": "https://doi.org/10.1103/x6n8-hz3k",
        "reason": "作者讨论部分已明确列出；目前应作为模型缺口，不包装为未经研究的新方向。"
      }
    ]
  },
  {
    "date": "2026-10-17",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-17",
    "scope": "2026-10-17，据本期实际读过的CrN、FeV₂O₄、CeRu₂与4Hₐ-NbSe₂主文/SI、论文中最近邻文献及历史简报检索作初步查新；不是完整专利/学位论文检索。",
    "limitations": [
      "未完成专利与学位论文查新；没有足够证据支持可立项的限定检索未见直接报道候选。",
      "未合成、未计算、未测量任何新候选；研究设想不计论文或精读数。",
      "未读到正文的两篇Accepted不作为新材料预测依据。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "CrN表面形貌的电磁全波建模",
        "url": "https://arxiv.org/abs/2610.21856v1",
        "reason": "主文已明确讨论并计划后续详细建模；不能当本站首次方向。"
      },
      {
        "title": "FeV₂O₄中间相Raman/红外检验动态Jahn–Teller",
        "url": "https://doi.org/10.1103/j864-1gpm",
        "reason": "作者结论已经提出；本轮未完成专利/学位论文与等价光谱研究查新。"
      },
      {
        "title": "CeRu₂双带混合态热输运及元素Nb近邻比较",
        "url": "https://arxiv.org/abs/2610.22361v1",
        "reason": "主文已有双带热Hall与Note added中Nb相关预印本；普通稳健性检查不是新方向。"
      },
      {
        "title": "4Hₐ-NbSe₂无序、旋转对称及有限动量配对",
        "url": "https://doi.org/10.1038/s41467-026-78384-1",
        "reason": "本篇主图3–5、SI Note12及最近邻4Hᵦ-TaS₂（2025）已有直接或等价线索；普通换电极/扫角控制不能当未经研究的新方向。"
      }
    ]
  },
  {
    "date": "2026-10-16",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-16",
    "scope": "根据本期已读正文/SI审视候选；仅完成原论文、文中近邻工作及部分公开网页检索，不构成完整查新报告。",
    "limitations": [
      "本轮未完成专利、学位论文与全部预印本逐项查新；没有候选达到可声称限定检索未见直接报道的最低标准。",
      "未合成、未计算、未测量任何新候选；不编造稳定性、声子、Tc或带隙。",
      "研究设想为0不等于论文为0，也不以常规未来工作充当新方向。"
    ],
    "ideas": [],
    "rejected": [
      {
        "title": "FGT/WSe₂纳米Hall与斯格明子成像",
        "url": "https://doi.org/10.1002/adfm.79018",
        "reason": "主文已明确建议纳米器件和直接磁成像，不能再称本站未有人做过的方向。"
      },
      {
        "title": "MnSb₂Te₄反位诱导DMI/Rashba或非线性光学",
        "url": "https://doi.org/10.1002/adfm.78922",
        "reason": "作者已讨论这些后续物理可能性；尚无排除等价研究的查新证据。"
      },
      {
        "title": "天然kagome材料的高温分数反常量子Hall",
        "url": "https://doi.org/10.1038/s41567-026-03492-0",
        "reason": "属于作者既有目标；SI的14–29 meV为理论量，不是本站新预测或已测Tc。"
      },
      {
        "title": "EuSe降低杂质损耗并测AFM/FiM动力学",
        "url": "https://arxiv.org/abs/2610.21733",
        "reason": "作者结论已提出；不是本站新方向，未完成专利/学位论文查新。"
      },
      {
        "title": "Rb三角磁体用ESR区分g、D与Δ",
        "url": "https://arxiv.org/abs/2610.21154",
        "reason": "作者明确建议ESR及确定相互作用；不能把常规后续验证包装为无人做过。"
      },
      {
        "title": "RuO₂超薄膜的无序—应变竞争",
        "url": "https://arxiv.org/abs/2610.21163",
        "reason": "本稿§VI B及先前文献已讨论，本站未完成等价研究排除。"
      }
    ]
  },
  {
    "date": "2026-10-15",
    "schemaVersion": 1,
    "reviewedAt": "2026-10-15",
    "scope": "本轮为公开网页与出版社/作者预印本定向初筛，检索材料名、分子全称/缩写、混合插层、同位素和生长传质组合；已核对下列最近邻工作。不是系统综述、正式科技查新或专利可实施性判断。未将搜索结果条数当成全球文献数。",
    "limitations": [
      "没有任何候选被确认“以前无人做过”。未检出仅限本页公开列出的检索范围、日期和问题组合。未发表工作、未被索引文献及专利全文仍可能构成先例。",
      "Nature Synthesis近邻工作本轮实际核对出版社公开摘要/图题；ACS Nano同位素工作实际核对公开索引摘要/SI说明，正文访问失败。未读到的实验细节不当作已排除。",
      "候选材料未合成、未做DFT/声子或自由能计算；不提供臆造的稳定结构、晶格常数、Tc、带隙或成功率。设想与本期4篇已发表/预印论文严格分开计数。"
    ],
    "ideas": [
      {
        "id": "tas2-mixed-guests-charge-matched",
        "kind": "material",
        "status": "needs-review",
        "paperIndex": 3,
        "title": "候选：固定总客体含量的TMA/TEA混合插层TaS₂",
        "material": "(TMA)ₚ(TEA)ᑫTaS₂，p+q=x；x与混合比例均须实测",
        "evidenceLevel": "化学/结构假设；未合成、未计算；新颖性待核查",
        "question": "能否在同一层间隙形成真正均匀的混合客体单相，并在尽量匹配载流子密度的条件下，将客体无序与层间解耦对超导相位的影响分开？",
        "prediction": "若混合客体单相确实存在，且总客体含量与实际载流子密度可以匹配，改变客体比例可能改变层间距分布和散射，而不必同步改变名义注入电荷。是否改变零场非互易与相位敏感响应是待实验检验的预测，不预言Tc升高，也不预言必然出现s+is′。",
        "basis": "本期TaS₂/NbSe₂结显示插层态、底电极和几何共同影响非互易。TMA⁺/TEA⁺都是一价客体，因此p+q固定只给形式电荷控制的起点，不保证实际转移电荷固定；须用成分、谱学与多带输运共同约束。混合离子也可能按尺寸分相或优先插入，不能由投料混合比例推成晶内比例。",
        "difference": "已知TMA、TEA等端元及相邻区域不同客体的横向异质结构不新。本候选刻意限定为同一相/同一层间隙内的混合分布、实测总含量控制与相位测量；仍未查清是否已有完全等价的混合客体研究。仅凭化学式多写一种离子不构成创新，因此当前状态为待查新，暂不建议直接立项。",
        "priorArt": [
          {
            "title": "Galvanic intercalation of molecular cations into van der Waals materials and heterostructures · Nature Synthesis",
            "url": "https://www.nature.com/articles/s44160-025-00935-z",
            "overlap": "已报道多种分子、50种超晶格、选择性垂直插层，以及同片相邻区域插入不同分子。单客体/空间分区不能作为本候选的新意。",
            "access": "本轮核对出版社公开摘要与图3–5题目，受限主文/SI未完整读取；必须继续核对是否含混合客体。"
          },
          {
            "title": "本期分子插层Josephson结 · arXiv:2610.16483v1",
            "url": "https://arxiv.org/abs/2610.16483v1",
            "overlap": "已完成选择插层、倒置电极和下方NbSe₂追加插层，零场二极管本身不是新方向。",
            "access": "本期正文、Methods、主图1–4及附SI已读。"
          },
          {
            "title": "Unconventional superconductivity in chiral molecule–TaS₂ hybrid superlattices · Nature 2024",
            "url": "https://www.nature.com/articles/s41586-024-07625-4",
            "overlap": "手性插层、Little–Parks相移与场自由二极管已有先例，不能将其重复包装为首次。",
            "access": "本轮核对出版社摘要与公开图题/对照说明，非全主文精读。"
          }
        ],
        "plan": [
          "查新前置：按TMA/TEA全称、其他同义客体、mixed guest、co-intercalation、solid solution、staging检索近邻论文和引用链；如发现同样混合相和同样问题，删除或改为复现课题。",
          "先做可合成性筛选：建立纯TMA、纯TEA和混合客体候选的结构模型，比较混合/相分离构型的形成能、色散处理与不同占据的影响；必要时检查动力学稳定性。当前没有执行这些计算。",
          "只有通过配方与安全评估后才做小规模试验。用溶解后定量NMR/元素分析或适用质谱确定实际客体比例与总含量，再用衍射和空间成分证据排除两端元相分离；普通EDS不能定量分辨两种有机阳离子。",
          "结构与组成合格后，选厚度/面积/接触/氧化层相近的器件，比较常态输运、临界场、开关分布与独立电流–相位关系。不能只凭Hall单带浓度或电阻Tc宣称控制了多带态。"
        ],
        "controls": [
          "两种已知端元、等处理未插层参照、刻意制成的两端元物理混合/分区参照。",
          "相同总客体含量但不同混合比例；实际电荷转移/载流子不能匹配时，将其作为额外变量而非硬称等掺杂。",
          "相同底接触几何、界面氧化/厚度、磁场历史和跨器件统计；将化学与器件批次分开。"
        ],
        "falsifiers": [
          "衍射/局部成分证据只支持相分离或单客体优先插入：放弃“混合固溶相”称谓。",
          "观测变化完全随载流子、厚度、接触或氧化层变化而消失：不能归因于客体无序。",
          "近邻全文或专利/学位论文已覆盖相同混合相和等价研究问题：撤回新颖性候选。"
        ],
        "feasibility": "可从已有TaS₂母晶和有机插层路线评估，需定量有机组成、衍射/局域表征与低温设备；真正相位测量和稀释制冷门槛高。未核实用户是否具备这些条件，不估算虚构成本。",
        "risks": "混合客体可能不相容、产生分级结构/相分离或分解；名义等价不等于相同载流子密度。电化学与有机溶剂条件需实验室审核。本条不是已验证制备配方。",
        "nextStep": "首先获取并核对Nature Synthesis近邻工作的完整主文、SI及材料清单，再做混合占据/分相计算；在此之前不投入新材料长晶或器件批量制备。",
        "queries": [
          "TaS2 mixed tetramethylammonium tetraethylammonium intercalation superconductivity",
          "\"TaS2\" \"TMA\" \"TEA\" mixed / Josephson",
          "\"tantalum disulfide\" \"mixed\" \"tetraethylammonium\"",
          "\"TaS2\" \"cointercalation\" ammonium superconductivity",
          "\"TaS2\" \"mixed-cation\" superconductivity",
          "site:patents.google.com \"TaS2\" \"tetramethylammonium\" \"tetraethylammonium\""
        ],
        "remainingChecks": [
          "近邻50种材料清单、主文/SI中的同槽共插层、分级和交换反应。",
          "更早季铵盐插层文献、学位论文、前后向引用与未公开/未索引工作。",
          "专利定向搜索仅为初筛，未逐项核查权利要求；不构成可实施性或首创结论。"
        ]
      },
      {
        "id": "ptse2-isotope-cap-transport",
        "kind": "measurement",
        "status": "not-found-in-scope",
        "paperIndex": 1,
        "title": "候选：用硒同位素脉冲追踪GO盖层下的生长通道",
        "material": "rGO/PtSe₂/rGO；稳定Se同位素示踪，非放射性实验",
        "evidenceLevel": "机制实验提案；未测量、未拟合；仅限定检索未见直接对应",
        "question": "PtSe₂约束生长中，Se主要从GO缺陷穿过顶面，还是从盖层边缘进入后横向扩散？GO还原何时将该通道关闭？",
        "prediction": "以两种可分辨的稳定Se同位素前后供料，并固定总Se剂量和盖层条件。若边缘扩散控制且交换可忽略，后供同位素的空间分数可能与到边缘/预设开口的距离及脉冲时间关联，扩散主导区可能呈长度随时间平方根增长；若顶面分布式渗透占优，空间图将更受局部缺陷分布控制。这是竞争假设，不是已经计算出的扩散系数或必然标度。",
        "basis": "本期PtSe₂正文允许“穿GO”和“边缘进入”两条路径，且提示厚GO可能造成不完全硒化，尚未直接分离传质与还原。单看最终STEM形貌无法回答反应前沿来自哪里。同位素提供在相同元素化学条件下追踪前后供料的思路，但必须排除后生长交换和同位素源切换滞后。",
        "difference": "同位素示踪二维材料生长并非新方法：MoS₂已有Mo同位素追踪上下层生长，PtSe₂也有天然同位素/ToF-SIMS分析。此候选限定为GO还原过程中的Se入口与关闭时间、边缘几何/脉冲时序的联合可区分测试。本轮列出的查询未发现这个完整问题组合的直接报道；这不证明世界上没有做过，也不意味着直接使用同位素就足够创新。",
        "priorArt": [
          {
            "title": "本期Graphene-Confined Growth of Few-Layer PtSe₂ · arXiv:2610.15022v1",
            "url": "https://arxiv.org/abs/2610.15022v1",
            "overlap": "已做GO约束、400/550 °C比较、STEM和XPS；两条Se传质路径已由作者提出，不能声称首次提出边缘扩散。",
            "access": "公开正文和图1–9已读；独立SI未取得。"
          },
          {
            "title": "Substrate-Directed Underlayer Growth of Bilayer MoS₂ Revealed by Mo Isotope Labeling · ACS Nano",
            "url": "https://doi.org/10.1021/acsnano.5c20844",
            "overlap": "已用Mo同位素、ToF-SIMS等区分层的形成次序；示踪方法本身不是原创。",
            "access": "本轮核对公开索引摘要及SI说明；出版社正文请求失败，未完成全文精读。"
          },
          {
            "title": "Investigation of Two-Dimensional… · Universität der Bundeswehr机构论文，第9章PtSe₂ ToF-SIMS",
            "url": "https://athene-forschung.unibw.de/doc/145422/145422.pdf",
            "overlap": "已有PtSe₂天然同位素谱和深度分布分析；仅测自然同位素峰不是新的示踪机制实验。",
            "access": "本轮核对机构公开索引的第9章/图69节选，未通读全篇学位论文。"
          }
        ],
        "plan": [
          "先补读PtSe₂独立SI与MoS₂示踪主文；对PtSe₂ isotope pulse-chase、isotopic exchange、graphene confinement等同义词继续查新。",
          "先用空载/参照样品标定两种稳定Se源切换的实际时间响应、纯度、背景与质量守恒；源切换时不得改变总化学势而把流量变化误当机制。",
          "在经过安全评估的装置中设计盖层开口/边缘距离与脉冲时序矩阵，明确这些是新设计而非论文已报告参数。保留无盖层、不同GO还原状态和已长成膜的后交换参照。",
          "使用具有足够横向分辨率的SIMS映射同位素分数，并与盖层缺陷/还原程度及Pt/Se成分图对齐；按仪器点扩散和溅射混合评估可解析尺度，不声称普通EDS能分辨同位素。",
          "同时比较边缘扩散、分布式渗透和反应限制模型；用独立时序/几何检验预测，而非只对单条剖面拟合一个D。"
        ],
        "controls": [
          "同位素供料先后次序互换，固定总Se剂量；无盖层与等厚不同还原程度盖层。",
          "已形成PtSe₂再做同位素暴露，检验后生长Se交换；无反应参照标定源滞后。",
          "预设微米级开口与到边缘距离对照，测束流/溅射造成的混合，记录衬底与温场。"
        ],
        "falsifiers": [
          "后交换或仪器混合抹去全部时间/空间记忆：该示踪方案不能判别入口，应暂停。",
          "仅边缘模型无法跨几何/时间预测，或顶面缺陷模型同样解释：不把平方根标度当唯一机制证明。",
          "检出既有PtSe₂/GO脉冲Se示踪已回答同一问题：降级为复现或撤出。"
        ],
        "feasibility": "需要两种稳定Se示踪源、可标定的切换装置及具足够空间分辨率的SIMS；普通Rigaku Ultima IV、Raman或EDS不能完成同位素定位。宜先合作做源/分辨率小样验证，不建议直接采购整套设备。",
        "risks": "极薄膜深度剖面容易受溅射混合影响；同位素成本、Se热处理通风和废物管理需评估。缺陷密度、化学势、反应与还原同步变化可能使问题不可辨识。",
        "nextStep": "先确认合作SIMS能分辨两种所选稳定Se同位素及所需横向尺度；用已生长膜做交换参照，若时间记忆保不住就不继续正式矩阵。",
        "queries": [
          "\"PtSe2\" \"isotope\" \"graphene\" growth",
          "\"PtSe2\" \"isotope\" selenization",
          "\"PtSe2\" \"isotopic\" growth",
          "\"PtSe2\" \"isotope labeling\" growth selenium",
          "\"PtSe2\" \"isotope\" diffusion selenization graphene oxide",
          "isotope labeling MoS2 growth mechanism selenium"
        ],
        "remainingChecks": [
          "PtSe₂/GO原文独立SI、相关学位论文完整章节和引用链尚需核对。",
          "未完成WoS/Scopus等订阅数据库的系统检索；arXiv更新、学位论文与专利族可能有遗漏。",
          "没有实验或数值结果，不能填入扩散常数、反应势垒、通道占比或“首次证明”。"
        ]
      }
    ],
    "rejected": [
      {
        "title": "仅把TMA换成TEA，或同片分区插入两种分子",
        "url": "https://www.nature.com/articles/s44160-025-00935-z",
        "reason": "单客体系列及横向/垂直选择插层已经报道，不能只换名字或空间排布就称为新材料。"
      },
      {
        "title": "用手性分子–TaS₂做Little–Parks和零场二极管",
        "url": "https://www.nature.com/articles/s41586-024-07625-4",
        "reason": "这些物性组合已有公开实验先例，本页不重复推荐为首次。"
      },
      {
        "title": "首次用同位素观察二维材料的受限生长",
        "url": "https://doi.org/10.1021/acsnano.5c20844",
        "reason": "MoS₂同位素受限生长已有研究；必须明确新的材料机制问题与可区分实验，而非给已有方法换材料名。"
      }
    ]
  },
  {
    "date": "2026-10-14",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-15",
    "scope": "2026-11-15 回补时检索材料化学式、同义名、目标测量、论文/预印本以及学位论文和专利线索。",
    "limitations": [
      "已确认固溶体系有先行工作；差异限定为测量和对照设计。可制备性以及对具体方案的新颖性仍需核对。"
    ],
    "ideas": [
      {
        "id": "cras-sb-matched-b-axis",
        "kind": "measurement",
        "status": "needs-review",
        "paperIndex": 7,
        "title": "在等 b 晶格参数下比较 CrAs₁₋ₓSbₓ 与 CrAs 的一阶应力相线",
        "material": "保留 MnP 型的低 Sb CrAs₁₋ₓSbₓ 单晶，b 轴单轴加载",
        "evidenceLevel": "既有固溶体系上的结构—应力检验。未生长、未加载、未算能带。",
        "question": "已知同族 Sb 替换后，调回与纯 CrAs 相同的 b，超弹性平台与磁相界能否重合？",
        "prediction": "若 b 主导、且替换主要通过晶格作用调节轨道占据，磁与力学转变在相同实测 b 时应在误差内接近。若 b 已匹配而有系统差异，应检查 Cr–Pn 键角、配体共价性/SOC、无序与杂相，单坐标模型即被证伪。",
        "basis": "母体正式版的近恒应力平台与 b 晶格跳变同量级，计算提示 Cr dxy 对 b 敏感。Sb 与 As 同族、名义电子计数相同，Sb 的 5p 更扩展，自旋轨道更强，替换仍可能改变 Cr–Pn 杂化、超交换和占位分布。不能把化学压力等同于施加反向机械压力。",
        "difference": "Sb 系列及静水压/结构相图已经发表。这里限定在单相低掺杂样品，直接用原位衍射匹配 b 后比较应力平台、磁相指纹与 a/c 轴对照。",
        "plan": [
          "同批做 x=0 和两个低 Sb 实测成分，粉末与 Laue/单晶 XRD 验证 Pnma，WDS 跨晶体扫点确认 Sb 均匀性。",
          "从同一块石料做等几何微梁，先在母体较安全的温区标定载荷与柔度，再进行可逆 b 轴加载。匹配 b 之后记录 a、c、磁指纹和卸载滞后。"
        ],
        "controls": [
          "母体 x=0，低 Sb 组成系列，纯 CrAs 的 a/c 轴加载与文献静水压作对照。",
          "CrSb 只作异结构端元参照和竞争相衍射指纹，不用于线性内插。"
        ],
        "falsifiers": [
          "b 匹配后，转变位置分离超过取向、衍射、应力和批次联合误差，则否定单一 b 参数解释。",
          "如出现新结构、应力平台不可逆、Sb 偏析或低温脆裂，暂停相线比较。"
        ],
        "feasibility": "生长、XRD、微探针可先筛；原位单晶微衍射和定量单轴系统需合作，优先室温和相变附近测量。",
        "risks": "化学无序、不同局域键角和竞争相均可能改变磁性，FIB 损伤与夹具滑移会被误读为应力效应。",
        "nextStep": "先补读早期固溶相图与学位论文确认单相窗口，再做组合物质验证。",
        "queries": [
          "CrAs1-xSbx uniaxial stress matching b lattice parameter",
          "chromium arsenide antimony combined chemical pressure uniaxial stress patent thesis",
          "CrAs Sb substitution magnetic helix critical strain"
        ],
        "remainingChecks": [
          "早期高压论文仅见题录，专利全库和非英语单轴加载全文未完成；现有同体系不申报为新组成。"
        ],
        "priorArt": [
          {
            "title": "Substitution Effects in CrAs Superconductor",
            "url": "https://eprints.kfupm.edu.sa/id/eprint/139931/",
            "overlap": "已研究 Sb 替换 CrAs 的体相性质。",
            "access": "大学学位论文库条目与摘要"
          },
          {
            "title": "Identification de la phase à haute pression des alliages du système CrAs₁₋ₓSbₓ",
            "url": "https://pascal-francis.inist.fr/vibad/index.php?action=getRecordDetail&idt=9097981",
            "overlap": "既有静水高压衍射和磁相图线索，必须核对全文以辨别等价性。",
            "access": "INIST 题录"
          },
          {
            "title": "Evolution of Magnetic Double Helix and Quantum Criticality near a Dome of Superconductivity in CrAs",
            "url": "https://doi.org/10.1103/PhysRevX.8.031017",
            "overlap": "母体静水压力与 P 替换的磁结构已有实验。",
            "access": "期刊公开正文摘要及结论"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "Substitution Effects in CrAs Superconductor",
        "url": "https://eprints.kfupm.edu.sa/id/eprint/139931/",
        "reason": "同一替代体系已有报道，剔除以材料组成自身为创新点的路线。"
      }
    ]
  },
  {
    "date": "2026-10-13",
    "schemaVersion": 1,
    "reviewedAt": "2026-11-15",
    "scope": "2026-11-15 回补时检索材料化学式、同义名、目标测量、论文/预印本以及学位论文和专利线索。",
    "limitations": [
      "已确认固溶体系有先行工作；差异限定为测量和对照设计。可制备性以及对具体方案的新颖性仍需核对。"
    ],
    "ideas": [
      {
        "id": "cs-cobalt-mixed-halide-esr",
        "kind": "measurement",
        "status": "needs-review",
        "paperIndex": 2,
        "title": "混卤 Cs₂CoCl₄₋ₓBrₓ 的局域各向异性是否先于链交换改变",
        "material": "正交 Cs₂CoCl₄₋ₓBrₓ 的低 Br 组成序列",
        "evidenceLevel": "已知固溶体系上的待查新测量假设。未生长新样品、未算能级。",
        "question": "低 Br 取代后，局域双重态间隔和有效链交换能否仍由一套单离子参数解释？",
        "prediction": "若少量 Br 优先改变 Co 的局域配位且存在明显静态环境差异，15 K 的 A/B 线中心联立拟合将先出现超出纯样误差的展宽或分支，而低温有效链尺度变化较小。若只是统一改变晶场，则应能用一个连续变化的 D 同时拟合 a、b 两方向，无须引入第二配位环境。",
        "basis": "母体 ESR 中 D/kB≈7.9 K，链内裸交换引用值 J/kB≈0.74 K。Cl⁻→Br⁻ 为同族等价配体替换，名义 Co²⁺仍为 3d⁷，磁位点未被稀释。六配位数值不直接用于四面体；Br 的体积、可极化性和更强配体 SOC 可改变 Co–X 共价性和晶场。交换同时依赖间接卤素重叠及键角，所以 D/J 的方向不预设。",
        "difference": "学位论文已经制备并研究该固溶系列。本方案的具体差别是用 3–15 K、a/b 两轴、多频 ESR 区分单一 D 漂移与局域 D 分布，并与同片低温交换标尺交叉校准。",
        "plan": [
          "先对纯 Cl、两个低 Br 实测组成和可获得的 Br 端元做粉末/单晶 XRD、WDS 或微区 EDS。先复现已有水溶液生长文献。",
          "每块晶体测两方向 A/B 温变和 15 K 频散，可先用图 1 和 4 的代表频点；固定仪器响应后比较单一晶场与两环境拟合，再用低温磁化或热容约束 J。"
        ],
        "controls": [
          "纯 Cs₂CoCl₄ 作同轴和仪器漂移对照；Br 端元只作光谱参考，只有结构相同才用于连续趋势。",
          "同一名义成分两批晶体；比较正交主相与高 Cs 杂相，记录实际 Br 与空间均匀性。"
        ],
        "falsifiers": [
          "谱线在整个低 Br 序列均可由同一窄 D 分布描述，或换向后异常不再出现，否定多环境预测。",
          "出现 Cs₃CoX₅、相分离、铁磁杂质或样品组成无法重现，停止把超额线宽归因于内禀晶场。"
        ],
        "feasibility": "水溶液晶体制备和衍射可先独立进行，40–250 GHz 与高场需 ESR 合作平台。",
        "risks": "已知体系有共晶/非共晶结晶条件、杂相和潜在占位偏好。稀释 Br 后的相稳定性、新颖性与成分均匀性待核。",
        "nextStep": "先复现纯 Cl 的 a、b 轴双重态参数，再检查低 Br 晶体是否满足衍射与均匀性门槛。",
        "queries": [
          "Cs2CoCl4-xBrx mixed system electron spin resonance",
          "Cs2Co(Cl1-xBrx)4 crystal ESR Br substitution thesis patent",
          "Cs2CoCl4 Br anisotropy D Kramers resonance"
        ],
        "remainingChecks": [
          "公开网页、学位论文第 5 章和晶体学会议摘要已核，尚未全文排查未索引 ESR 会议、专利权利要求与数据库。"
        ],
        "priorArt": [
          {
            "title": "Thermodynamics of the Spin-Chain Compounds Cs₂CoCl₄ and Cu(C₄H₄N₂)(NO₃)₂",
            "url": "https://kups.ub.uni-koeln.de/6256/1/dissertation_breunig_2015.pdf",
            "overlap": "第 5 章明确已经有混卤晶体和热力学，组成自身已有报道。",
            "access": "科隆大学公开学位论文第 5 章及目录"
          },
          {
            "title": "混卤铯钴卤化物的晶体学会议报告",
            "url": "https://dgk-home.de/wp-content/uploads/2025/06/DGK_2019_Abstractband.pdf",
            "overlap": "报告了母液条件、混溶边界和 214 型若干晶体。",
            "access": "公开会议摘要"
          }
        ]
      }
    ],
    "rejected": [
      {
        "title": "Thermodynamics of the Spin-Chain Compounds Cs₂CoCl₄ and Cu(C₄H₄N₂)(NO₃)₂",
        "url": "https://kups.ub.uni-koeln.de/6256/1/dissertation_breunig_2015.pdf",
        "reason": "同一替代体系已有报道，剔除以材料组成自身为创新点的路线。"
      }
    ]
  }
] as const;
