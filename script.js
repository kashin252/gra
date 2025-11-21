// TOEIC Part 5 200本ノック 問題データ
const allCardData = [
    // --- 1. 品詞問題 (Parts of Speech) 40問 ---
    { id: "pos", category: "品詞", q: "Ms. Lee is a very _______ manager who always supports her team.", options: ["rely", "reliable", "reliably", "reliability"], a: "(B) reliable", t: "リーさんは常にチームを支える、とても信頼できるマネージャーです。", e: "空所は名詞managerを修飾する形容詞の位置。(B) reliable（信頼できる）が正解。relyは動詞、reliablyは副詞、reliabilityは名詞。" },
    { id: "pos", category: "品詞", q: "Please review the attached document _______ before signing it.", options: ["care", "careful", "carefully", "caring"], a: "(C) carefully", t: "署名する前に、添付書類を注意深く確認してください。", e: "動詞reviewを修飾する副詞が必要。(C) carefully（注意深く）が正解。" },
    { id: "pos", category: "品詞", q: "The _______ of the new security system took longer than expected.", options: ["install", "installed", "installation", "installs"], a: "(C) installation", t: "新しいセキュリティシステムの設置は、予想以上に時間がかかった。", e: "The ... of の形なので、空所には名詞が入る。(C) installation（設置）が正解。" },
    { id: "pos", category: "品詞", q: "We need to find a _______ solution to the problem.", options: ["create", "creative", "creatively", "creation"], a: "(B) creative", t: "私たちはその問題に対する創造的な解決策を見つける必要がある。", e: "名詞solutionを修飾する形容詞が必要。(B) creative（創造的な）が正解。" },
    { id: "pos", category: "品詞", q: "Access to the confidential files is strictly _______.", options: ["limit", "limits", "limited", "limitation"], a: "(C) limited", t: "機密ファイルへのアクセスは厳しく制限されている。", e: "is ... restricted/limited という受動態の形。(C) limited（制限された）が正解。" },
    { id: "pos", category: "品詞", q: "The CEO spoke _______ about the company's future.", options: ["optimistic", "optimist", "optimistically", "optimism"], a: "(C) optimistically", t: "CEOは会社の将来について楽観的に語った。", e: "動詞spokeを修飾する副詞が必要。(C) optimistically（楽観的に）が正解。" },
    { id: "pos", category: "品詞", q: "Customer _______ is our top priority.", options: ["satisfy", "satisfactory", "satisfaction", "satisfied"], a: "(C) satisfaction", t: "顧客満足は私たちの最優先事項です。", e: "Customer ... で複合名詞を作るか、主語になる名詞が必要。(C) satisfaction（満足）が正解。" },
    { id: "pos", category: "品詞", q: "It is _______ to wear a helmet in the construction zone.", options: ["mandate", "mandatory", "mandatorily", "mandates"], a: "(B) mandatory", t: "建設エリアではヘルメットの着用が義務付けられている。", e: "It is ... to do の構文。空所には形容詞が入る。(B) mandatory（義務的な）が正解。" },
    { id: "pos", category: "品詞", q: "The team worked _______ to meet the deadline.", options: ["cooperate", "cooperative", "cooperation", "cooperatively"], a: "(D) cooperatively", t: "チームは締め切りに間に合わせるために協力して働いた。", e: "動詞workedを修飾する副詞。(D) cooperatively（協力して）が正解。" },
    { id: "pos", category: "品詞", q: "There is a growing _______ for electric vehicles.", options: ["prefer", "preference", "preferable", "preferably"], a: "(B) preference", t: "電気自動車への選好（人気）が高まっている。", e: "冠詞aと形容詞growingに続く名詞が必要。(B) preference（好み、選好）が正解。" },
    { id: "pos", category: "品詞", q: "The instructions were _______ easy to understand.", options: ["surprise", "surprising", "surprisingly", "surprised"], a: "(C) surprisingly", t: "その説明書は驚くほど理解しやすかった。", e: "形容詞easyを修飾する副詞。(C) surprisingly（驚くほど）が正解。" },
    { id: "pos", category: "品詞", q: "We offer a wide _______ of office supplies.", options: ["vary", "variety", "various", "variable"], a: "(B) variety", t: "私たちは多種多様なオフィス用品を提供している。", e: "a wide variety of（多種多様な）という熟語。(B) varietyが正解。" },
    { id: "pos", category: "品詞", q: "The new policy is _______ to all employees.", options: ["apply", "application", "applicable", "applicant"], a: "(C) applicable", t: "新しい方針は全従業員に適用される。", e: "be ... to の形で「適用される」を表す形容詞。(C) applicableが正解。" },
    { id: "pos", category: "品詞", q: "He is a _______ respected scientist in his field.", options: ["high", "highest", "highly", "height"], a: "(C) highly", t: "彼はその分野で非常に尊敬されている科学者だ。", e: "過去分詞respectedを修飾する副詞。(C) highly（非常に）が正解。" },
    { id: "pos", category: "品詞", q: "The _______ of the bridge will be completed next year.", options: ["construct", "constructive", "construction", "constructs"], a: "(C) construction", t: "橋の建設は来年完了する予定だ。", e: "The ... of の形。名詞が入る。(C) construction（建設）が正解。" },
    { id: "pos", category: "品詞", q: "Please handle the merchandise _______.", options: ["gentle", "gently", "gentleness", "gentler"], a: "(B) gently", t: "商品は優しく扱ってください。", e: "動詞handleを修飾する副詞。(B) gently（優しく）が正解。" },
    { id: "pos", category: "品詞", q: "The seminar was _______ and engaging.", options: ["inform", "information", "informative", "informatively"], a: "(C) informative", t: "セミナーは有益で魅力的だった。", e: "was ... and engaging なので、形容詞が並列される。(C) informative（有益な）が正解。" },
    { id: "pos", category: "品詞", q: "Increased _______ is expected this quarter.", options: ["produce", "productive", "productively", "productivity"], a: "(D) productivity", t: "今四半期は生産性の向上が期待される。", e: "形容詞Increasedに続く主語となる名詞。(D) productivity（生産性）が正解。" },
    { id: "pos", category: "品詞", q: "The negotiations proceeded _______.", options: ["smooth", "smoothly", "smoothness", "smoothing"], a: "(B) smoothly", t: "交渉は円滑に進んだ。", e: "動詞proceededを修飾する副詞。(B) smoothly（円滑に）が正解。" },
    { id: "pos", category: "品詞", q: "We appreciate your _______ support.", options: ["continue", "continuous", "continuously", "continuity"], a: "(B) continuous", t: "継続的なご支援に感謝いたします。", e: "名詞supportを修飾する形容詞。(B) continuous（継続的な）が正解。" },
    { id: "pos", category: "品詞", q: "The hotel offers _______ views of the ocean.", options: ["spectacle", "spectacular", "spectator", "spectacularly"], a: "(B) spectacular", t: "そのホテルは壮観な海の眺めを提供している。", e: "名詞viewsを修飾する形容詞。(B) spectacular（壮観な）が正解。" },
    { id: "pos", category: "品詞", q: "Please respond _______ to this request.", options: ["prompt", "promptly", "promptness", "prompter"], a: "(B) promptly", t: "この要求には迅速に対応してください。", e: "動詞respondを修飾する副詞。(B) promptly（迅速に）が正解。" },
    { id: "pos", category: "品詞", q: "The decision was made _______ by the board.", options: ["unanimous", "unanimously", "unanimity", "unanimousness"], a: "(B) unanimously", t: "その決定は取締役会によって満場一致でなされた。", e: "動詞was madeを修飾する副詞。(B) unanimously（満場一致で）が正解。" },
    { id: "pos", category: "品詞", q: "Ensuring the _______ of our passengers is vital.", options: ["safe", "safely", "safety", "save"], a: "(C) safety", t: "乗客の安全を確保することは極めて重要だ。", e: "the ... of の形。名詞が必要。(C) safety（安全）が正解。" },
    { id: "pos", category: "品詞", q: "This product is _______ available online.", options: ["exclusive", "exclusively", "exclusion", "exclude"], a: "(B) exclusively", t: "この製品はオンライン限定で入手可能だ。", e: "形容詞availableを修飾する副詞。(B) exclusively（独占的に、～のみ）が正解。" },
    { id: "pos", category: "品詞", q: "He is _______ for managing the sales team.", options: ["response", "responsible", "responsibility", "responsibly"], a: "(B) responsible", t: "彼は営業チームの管理に責任がある。", e: "be responsible for（～に責任がある）という熟語。(B) responsibleが正解。" },
    { id: "pos", category: "品詞", q: "The _______ of the contract took several hours.", options: ["renew", "renewal", "renewable", "renewed"], a: "(B) renewal", t: "契約の更新には数時間かかった。", e: "The ... of の形。(B) renewal（更新）が正解。" },
    { id: "pos", category: "品詞", q: "It is _______ impossible to finish by noon.", options: ["virtual", "virtually", "virtue", "virtuous"], a: "(B) virtually", t: "正午までに終わらせるのは実質的に不可能だ。", e: "形容詞impossibleを修飾する副詞。(B) virtually（実質的に、ほとんど）が正解。" },
    { id: "pos", category: "品詞", q: "The director gave a _______ speech.", options: ["persuade", "persuasive", "persuasively", "persuasion"], a: "(B) persuasive", t: "取締役は説得力のあるスピーチをした。", e: "名詞speechを修飾する形容詞。(B) persuasive（説得力のある）が正解。" },
    { id: "pos", category: "品詞", q: "Please _______ the form completely.", options: ["fill", "full", "filling", "filly"], a: "(A) fill", t: "用紙に完全に記入してください。", e: "命令文の動詞の原形が必要。(A) fill（満たす、記入する）が正解。fill outで使われることが多いが文脈で判断。" },
    { id: "pos", category: "品詞", q: "The _______ of the new branch was delayed.", options: ["open", "opened", "opening", "openly"], a: "(C) opening", t: "新支店の開店が遅れた。", e: "The ... of の形。名詞が必要。(C) opening（開店）が正解。" },
    { id: "pos", category: "品詞", q: "The system runs _______ even under heavy load.", options: ["efficiency", "efficient", "efficiently", "efficacy"], a: "(C) efficiently", t: "そのシステムは高負荷下でも効率的に稼働する。", e: "動詞runsを修飾する副詞。(C) efficiently（効率的に）が正解。" },
    { id: "pos", category: "品詞", q: "We need to _______ our marketing strategy.", options: ["strength", "strengthen", "strong", "strongly"], a: "(B) strengthen", t: "私たちはマーケティング戦略を強化する必要がある。", e: "to不定詞の後ろなので動詞の原形。(B) strengthen（強化する）が正解。" },
    { id: "pos", category: "品詞", q: "The item is temporarily _______.", options: ["unavailable", "unavailability", "avail", "availability"], a: "(A) unavailable", t: "その商品は一時的に在庫切れ（利用不可）です。", e: "be動詞の補語になる形容詞。(A) unavailable（利用できない）が正解。" },
    { id: "pos", category: "品詞", q: "He checked the document _______ errors.", options: ["for", "to", "with", "on"], a: "(A) for", t: "彼は間違いがないか書類を確認した。", e: "check A for B（BがないかAを確認する）。(A) forが正解。" },
    { id: "pos", category: "品詞", q: "The event was a huge _______.", options: ["succeed", "success", "successful", "successfully"], a: "(B) success", t: "イベントは大成功だった。", e: "a huge ... で終わっているので名詞。(B) success（成功）が正解。" },
    { id: "pos", category: "品詞", q: "She works _______ to achieve her goals.", options: ["hard", "hardly", "hardness", "harden"], a: "(A) hard", t: "彼女は目標達成のために懸命に働いている。", e: "「一生懸命に」は副詞のhard。hardlyは「ほとんど～ない」という意味。(A) hardが正解。" },
    { id: "pos", category: "品詞", q: "The _______ costs are rising.", options: ["maintain", "maintenance", "maintained", "maintains"], a: "(B) maintenance", t: "維持費が上昇している。", e: "複合名詞 maintenance costs（維持費）。(B) maintenanceが正解。" },
    { id: "pos", category: "品詞", q: "It is _______ recommended to book in advance.", options: ["high", "highly", "height", "higher"], a: "(B) highly", t: "事前の予約が強く推奨されます。", e: "過去分詞recommendedを修飾する副詞。(B) highly（大いに、強く）が正解。" },
    { id: "pos", category: "品詞", q: "Access is restricted to _______ personnel only.", options: ["authority", "authorize", "authorized", "authorization"], a: "(C) authorized", t: "アクセスは許可された職員のみに制限されています。", e: "personnelを修飾する形容詞（分詞）。(C) authorized（権限を与えられた、許可された）が正解。" },

    // --- 2. 動詞・時制・態 (Verbs) 40問 ---
    { id: "verb", category: "動詞", q: "By the time he arrives, we _______ the meeting.", options: ["will finish", "will have finished", "finished", "have finished"], a: "(B) will have finished", t: "彼が到着する頃には、私たちは会議を終えているだろう。", e: "未来のある時点（彼が到着する時）までの完了を表す「未来完了形」。(B) will have finishedが正解。" },
    { id: "verb", category: "動詞", q: "The report _______ by the manager yesterday.", options: ["reviews", "reviewed", "was reviewed", "has reviewed"], a: "(C) was reviewed", t: "レポートは昨日、マネージャーによって確認された。", e: "yesterdayがあるので過去形。かつ受動態。(C) was reviewedが正解。" },
    { id: "verb", category: "動詞", q: "Ms. Kato _______ for the company for ten years next month.", options: ["is working", "has worked", "will have been working", "worked"], a: "(C) will have been working", t: "加藤さんは来月で10年間この会社で働いていることになる。", e: "未来のある時点までの継続を表す「未来完了進行形」。(C) will have been workingが正解。" },
    { id: "verb", category: "動詞", q: "If I _______ you, I would accept the offer.", options: ["am", "was", "were", "have been"], a: "(C) were", t: "もし私があなたなら、そのオファーを受けるだろう。", e: "現在の事実に反する仮定（仮定法過去）。be動詞はwereを使うのが原則。(C) wereが正解。" },
    { id: "verb", category: "動詞", q: "The package _______ just arrived.", options: ["is", "does", "has", "did"], a: "(C) has", t: "荷物はちょうど到着したところだ。", e: "完了形（just + 過去分詞）。助動詞haveが必要。(C) hasが正解。" },
    { id: "verb", category: "動詞", q: "He suggested that the meeting _______ postponed.", options: ["is", "be", "was", "will be"], a: "(B) be", t: "彼は会議を延期することを提案した。", e: "提案・要求の動詞(suggest)に続くthat節内は動詞の原形（仮定法現在）。(B) beが正解。" },
    { id: "verb", category: "動詞", q: "The guests _______ in the lobby now.", options: ["wait", "waited", "are waiting", "have waited"], a: "(C) are waiting", t: "客たちは今ロビーで待っている。", e: "nowがあるので現在進行形。(C) are waitingが正解。" },
    { id: "verb", category: "動詞", q: "We look forward to _______ from you.", options: ["hear", "hearing", "heard", "hears"], a: "(B) hearing", t: "あなたからの連絡を楽しみにしています。", e: "look forward to の to は前置詞なので、後ろは動名詞(-ing)。(B) hearingが正解。" },
    { id: "verb", category: "動詞", q: "The CEO _______ the branch office last week.", options: ["visit", "visits", "visited", "visiting"], a: "(C) visited", t: "CEOは先週支社を訪問した。", e: "last weekがあるので過去形。(C) visitedが正解。" },
    { id: "verb", category: "動詞", q: "Employees are required _______ uniforms.", options: ["wear", "wearing", "to wear", "worn"], a: "(C) to wear", t: "従業員は制服の着用を求められている。", e: "be required to do（～するよう求められる）。(C) to wearが正解。" },
    { id: "verb", category: "動詞", q: "Had I known about the traffic, I _______ earlier.", options: ["leave", "left", "would leave", "would have left"], a: "(D) would have left", t: "もし渋滞について知っていたら、もっと早く出発していただろう。", e: "仮定法過去完了の倒置（If I had known...）。帰結節は would have p.p.。(D) would have leftが正解。" },
    { id: "verb", category: "動詞", q: "The factory _______ closed since last Friday.", options: ["is", "was", "has been", "will be"], a: "(C) has been", t: "工場は先週の金曜日から閉鎖されている。", e: "since（～以来）があるので現在完了形。(C) has beenが正解。" },
    { id: "verb", category: "動詞", q: "Before he became a manager, he _______ in sales.", options: ["works", "has worked", "had worked", "working"], a: "(C) had worked", t: "マネージャーになる前、彼は営業で働いていた。", e: "過去のある時点（マネージャーになった時）より前のことなので過去完了形。(C) had workedが正解。" },
    { id: "verb", category: "動詞", q: "Please _______ me know if you have questions.", options: ["let", "make", "get", "have"], a: "(A) let", t: "質問があれば知らせてください。", e: "let + O + 原形（Oに～させる）。Let me knowは定型表現。(A) letが正解。" },
    { id: "verb", category: "動詞", q: "I enjoyed _______ with you.", options: ["work", "to work", "working", "worked"], a: "(C) working", t: "あなたと働けて楽しかった。", e: "enjoyは動名詞(-ing)を目的語にとる動詞。(C) workingが正解。" },
    { id: "verb", category: "動詞", q: "The manual _______ clearly explains the process is missing.", options: ["who", "which", "what", "where"], a: "(B) which", t: "手順を明確に説明しているマニュアルが見当たらない。", e: "関係代名詞。先行詞がmanual（物）なので(B) which（またはthat）が正解。" },
    { id: "verb", category: "動詞", q: "We plan _______ a new store next year.", options: ["open", "opening", "to open", "opened"], a: "(C) to open", t: "来年新しい店を開く予定だ。", e: "planはto不定詞を目的語にとる動詞。(C) to openが正解。" },
    { id: "verb", category: "動詞", q: "The problem _______ by the technicians right now.", options: ["is fixing", "is being fixed", "has fixed", "fixed"], a: "(B) is being fixed", t: "その問題は今、技術者によって修理されているところだ。", e: "現在進行形の受動態（is being p.p.）。(B) is being fixedが正解。" },
    { id: "verb", category: "動詞", q: "He denied _______ the money.", options: ["steal", "to steal", "stealing", "stolen"], a: "(C) stealing", t: "彼はお金を盗んだことを否定した。", e: "denyは動名詞(-ing)を目的語にとる動詞。(C) stealingが正解。" },
    { id: "verb", category: "動詞", q: "I would rather _______ home tonight.", options: ["stay", "to stay", "staying", "stayed"], a: "(A) stay", t: "今夜はむしろ家にいたい。", e: "would rather + 原形（むしろ～したい）。(A) stayが正解。" },
    { id: "verb", category: "動詞", q: "It is important that he _______ on time.", options: ["arrive", "arrives", "arrived", "arriving"], a: "(A) arrive", t: "彼が時間通りに到着することが重要だ。", e: "importantなどの形容詞に続くthat節内は動詞の原形（仮定法現在）。(A) arriveが正解。" },
    { id: "verb", category: "動詞", q: "Would you mind _______ the window?", options: ["open", "opening", "to open", "opened"], a: "(B) opening", t: "窓を開けていただけませんか？", e: "mindは動名詞(-ing)を目的語にとる。(B) openingが正解。" },
    { id: "verb", category: "動詞", q: "The flight _______ due to bad weather.", options: ["cancelled", "was cancelled", "cancelling", "has cancelled"], a: "(B) was cancelled", t: "悪天候のためフライトはキャンセルされた。", e: "フライトは「キャンセルされる」側なので受動態。(B) was cancelledが正解。" },
    { id: "verb", category: "動詞", q: "He _______ to the gym three times a week.", options: ["go", "goes", "going", "gone"], a: "(B) goes", t: "彼は週に3回ジムに行く。", e: "習慣的動作は現在形。三人称単数なので(B) goesが正解。" },
    { id: "verb", category: "動詞", q: "I _______ him since 2010.", options: ["know", "knew", "have known", "am knowing"], a: "(C) have known", t: "私は2010年から彼のことを知っている。", e: "継続を表す現在完了形。knowは進行形にしない。(C) have knownが正解。" },
    { id: "verb", category: "動詞", q: "Please help me _______ these boxes.", options: ["move", "moving", "moved", "movement"], a: "(A) move", t: "これらの箱を運ぶのを手伝ってください。", e: "help + O + (to) 原形。toは省略可能。(A) moveが正解。" },
    { id: "verb", category: "動詞", q: "The survey results _______ yesterday.", options: ["release", "released", "were released", "have released"], a: "(C) were released", t: "調査結果は昨日発表された。", e: "受動態かつ過去形。(C) were releasedが正解。" },
    { id: "verb", category: "動詞", q: "Consider _______ a consultant.", options: ["hire", "hiring", "to hire", "hired"], a: "(B) hiring", t: "コンサルタントを雇うことを検討しなさい。", e: "considerは動名詞(-ing)を目的語にとる。(B) hiringが正解。" },
    { id: "verb", category: "動詞", q: "The train _______ when we arrived at the station.", options: ["leaves", "left", "had left", "has left"], a: "(C) had left", t: "私たちが駅に着いた時、電車はすでに出発していた。", e: "着いた（過去）より前のアクションなので過去完了。(C) had leftが正解。" },
    { id: "verb", category: "動詞", q: "If it _______ tomorrow, the event will be cancelled.", options: ["rain", "rains", "will rain", "rained"], a: "(B) rains", t: "もし明日雨が降れば、イベントは中止になる。", e: "時・条件を表す副詞節の中では、未来のことでも現在形。(B) rainsが正解。" },
    { id: "verb", category: "動詞", q: "I saw him _______ the room.", options: ["enter", "entered", "to enter", "enters"], a: "(A) enter", t: "私は彼が部屋に入るのを見た。", e: "知覚動詞see + O + 原形（またはing）。(A) enterが正解。" },
    { id: "verb", category: "動詞", q: "The contract _______ by the end of the week.", options: ["sign", "will sign", "will be signed", "is signing"], a: "(C) will be signed", t: "契約書は今週末までに署名されるだろう。", e: "未来の受動態。(C) will be signedが正解。" },
    { id: "verb", category: "動詞", q: "Despite _______ tired, he finished the work.", options: ["be", "being", "been", "is"], a: "(B) being", t: "疲れていたにもかかわらず、彼は仕事を終えた。", e: "Despiteは前置詞なので後ろは名詞か動名詞。(B) beingが正解。" },
    { id: "verb", category: "動詞", q: "We decided _______ the project.", options: ["delay", "delaying", "to delay", "delayed"], a: "(C) to delay", t: "私たちはプロジェクトを遅らせることに決めた。", e: "decideはto不定詞をとる。(C) to delayが正解。" },
    { id: "verb", category: "動詞", q: "The machine needs _______.", options: ["repair", "repairing", "repaired", "repairs"], a: "(B) repairing", t: "その機械は修理が必要だ。", e: "need ~ing（～される必要がある）。need to be repairedと同じ。(B) repairingが正解。" },
    { id: "verb", category: "動詞", q: "I am used to _______ up early.", options: ["get", "getting", "got", "gotten"], a: "(B) getting", t: "私は早起きすることに慣れている。", e: "be used to ~ing（～に慣れている）。used to do（以前～した）と区別。(B) gettingが正解。" },
    { id: "verb", category: "動詞", q: "Please refrain from _______ photos.", options: ["take", "taking", "took", "taken"], a: "(B) taking", t: "写真撮影はご遠慮ください。", e: "fromは前置詞なので動名詞。(B) takingが正解。" },
    { id: "verb", category: "動詞", q: "The news made him _______.", options: ["happy", "happily", "happiness", "to be happy"], a: "(A) happy", t: "そのニュースは彼を幸せにした。", e: "make + O + C（形容詞）。(A) happyが正解。" },
    { id: "verb", category: "動詞", q: "Let's discuss the issue before _______ a decision.", options: ["make", "making", "made", "makes"], a: "(B) making", t: "決定を下す前にその問題について議論しよう。", e: "beforeは前置詞。(B) makingが正解。" },
    { id: "verb", category: "動詞", q: "He appeared _______ by the news.", options: ["surprising", "surprise", "surprised", "surprisingly"], a: "(C) surprised", t: "彼はそのニュースに驚いているようだった。", e: "感情を表す動詞の受動的用法（驚かされた＝驚いた）。(C) surprisedが正解。" },

    // --- 3. 前置詞・接続詞 (Prepositions & Conjunctions) 40問 ---
    { id: "prep", category: "前・接", q: "The meeting is scheduled _______ Monday.", options: ["at", "on", "in", "to"], a: "(B) on", t: "会議は月曜日に予定されている。", e: "曜日・特定の日付の前にはon。(B) onが正解。" },
    { id: "prep", category: "前・接", q: "Please submit the report _______ 5 PM.", options: ["until", "by", "on", "since"], a: "(B) by", t: "午後5時までにレポートを提出してください。", e: "期限を表す「～までに」はby。untilは継続。(B) byが正解。" },
    { id: "prep", category: "前・接", q: "He has been working here _______ 20 years.", options: ["since", "for", "in", "during"], a: "(B) for", t: "彼はここで20年間働いている。", e: "期間の長さ（～間）はfor。起点はsince。(B) forが正解。" },
    { id: "prep", category: "前・接", q: "_______ it was raining, we went out.", options: ["Despite", "Although", "However", "Because"], a: "(B) Although", t: "雨が降っていたが、外出した。", e: "後ろに節（S+V）が来ているので接続詞。逆接なので(B) Althoughが正解。Despiteは前置詞。" },
    { id: "prep", category: "前・接", q: "The seminar will take place _______ Chicago.", options: ["at", "on", "in", "to"], a: "(C) in", t: "セミナーはシカゴで開催される。", e: "都市や国など広い場所にはin。(C) inが正解。" },
    { id: "prep", category: "前・接", q: "We cannot process the order _______ we receive payment.", options: ["until", "by", "during", "within"], a: "(A) until", t: "支払いを受け取るまで注文を処理できません。", e: "継続の終点（～までずっと）を表す接続詞。(A) untilが正解。" },
    { id: "prep", category: "前・接", q: "_______ the bad weather, the flight was on time.", options: ["Although", "Despite", "Even though", "However"], a: "(B) Despite", t: "悪天候にもかかわらず、フライトは定刻通りだった。", e: "後ろが名詞句なので前置詞。(B) Despite（～にもかかわらず）が正解。" },
    { id: "prep", category: "前・接", q: "Please contact me _______ email.", options: ["by", "with", "in", "on"], a: "(A) by", t: "メールで連絡してください。", e: "手段を表すby。(A) byが正解。" },
    { id: "prep", category: "前・接", q: "He is responsible _______ the project.", options: ["to", "for", "with", "of"], a: "(B) for", t: "彼はそのプロジェクトの責任者だ。", e: "be responsible for（～に責任がある）。(B) forが正解。" },
    { id: "prep", category: "前・接", q: "We walked _______ the river.", options: ["along", "between", "among", "during"], a: "(A) along", t: "私たちは川沿いを歩いた。", e: "「～に沿って」はalong。(A) alongが正解。" },
    { id: "prep", category: "前・接", q: "_______ you leave, please turn off the lights.", options: ["Before", "During", "So", "Therefore"], a: "(A) Before", t: "帰る前に電気を消してください。", e: "時を表す接続詞。(A) Beforeが正解。" },
    { id: "prep", category: "前・接", q: "The store is located _______ the bank and the post office.", options: ["among", "between", "through", "within"], a: "(B) between", t: "その店は銀行と郵便局の間にある。", e: "2つのものの間はbetween。(B) betweenが正解。" },
    { id: "prep", category: "前・接", q: "He apologized _______ being late.", options: ["to", "for", "with", "at"], a: "(B) for", t: "彼は遅刻したことを謝罪した。", e: "apologize for 原因。(B) forが正解。" },
    { id: "prep", category: "前・接", q: "The conference is _______ August 15th.", options: ["in", "at", "on", "by"], a: "(C) on", t: "会議は8月15日にある。", e: "特定の日付はon。(C) onが正解。" },
    { id: "prep", category: "前・接", q: "_______ of the delay, we arrived on time.", options: ["Because", "Due", "In spite", "Although"], a: "(C) In spite", t: "遅れにもかかわらず、時間通りに到着した。", e: "In spite of（～にもかかわらず）。Because ofは理由。Due toは理由。(C) In spiteが正解。" },
    { id: "prep", category: "前・接", q: "Please look _______ the document carefully.", options: ["through", "up", "in", "on"], a: "(A) through", t: "書類にしっかり目を通してください。", e: "look through（目を通す）。(A) throughが正解。" },
    { id: "prep", category: "前・接", q: "This service is available _______ 24 hours.", options: ["in", "within", "for", "by"], a: "(B) within", t: "このサービスは24時間以内に利用可能です。", e: "期間内を表すwithin。(B) withinが正解。" },
    { id: "prep", category: "前・接", q: "_______ addition to English, he speaks French.", options: ["In", "On", "To", "For"], a: "(A) In", t: "英語に加えて、彼はフランス語も話す。", e: "In addition to（～に加えて）。(A) Inが正解。" },
    { id: "prep", category: "前・接", q: "I will wait _______ he arrives.", options: ["by", "until", "during", "for"], a: "(B) until", t: "彼が到着するまで待つ。", e: "後ろにS+Vが来ているので接続詞until。(B) untilが正解。" },
    { id: "prep", category: "前・接", q: "The price includes tax, _______ shipping is extra.", options: ["and", "but", "or", "so"], a: "(B) but", t: "価格には税が含まれているが、送料は別だ。", e: "逆接の接続詞。(B) butが正解。" },
    { id: "prep", category: "前・接", q: "Prices have risen _______ 10%.", options: ["in", "at", "by", "on"], a: "(C) by", t: "価格が10%上昇した。", e: "差・程度を表すby。(C) byが正解。" },
    { id: "prep", category: "前・接", q: "The hotel is _______ the station.", options: ["near", "nearly", "next", "close"], a: "(A) near", t: "ホテルは駅の近くだ。", e: "nearは前置詞的に使える。next to, close toならOK。(A) nearが正解。" },
    { id: "prep", category: "前・接", q: "_______ case of emergency, press the button.", options: ["In", "On", "At", "By"], a: "(A) In", t: "緊急の場合はボタンを押してください。", e: "In case of（～の場合には）。(A) Inが正解。" },
    { id: "prep", category: "前・接", q: "We need to discuss _______ the contract.", options: ["about", "on", "to", "---"], a: "(D) ---", t: "私たちは契約について話し合う必要がある。", e: "discussは他動詞なので前置詞不要（× discuss about）。(D) ---（なし）が正解。" },
    { id: "prep", category: "前・接", q: "He is interested _______ history.", options: ["at", "on", "in", "with"], a: "(C) in", t: "彼は歴史に興味がある。", e: "be interested in（～に興味がある）。(C) inが正解。" },
    { id: "prep", category: "前・接", q: "According _______ the report, sales are up.", options: ["to", "with", "by", "for"], a: "(A) to", t: "レポートによると、売上は上昇している。", e: "According to（～によると）。(A) toが正解。" },
    { id: "prep", category: "前・接", q: "He provided us _______ the information.", options: ["to", "with", "for", "of"], a: "(B) with", t: "彼は私たちに情報を提供した。", e: "provide 人 with 物（人に物を提供する）。(B) withが正解。" },
    { id: "prep", category: "前・接", q: "_______ he is experienced, he didn't get the job.", options: ["Because", "Since", "Although", "Despite"], a: "(C) Although", t: "彼は経験豊富だが、その仕事を得られなかった。", e: "逆接の接続詞。(C) Althoughが正解。" },
    { id: "prep", category: "前・接", q: "The key _______ success is hard work.", options: ["of", "for", "to", "in"], a: "(C) to", t: "成功への鍵は勤勉さだ。", e: "key to（～への鍵）。(C) toが正解。" },
    { id: "prep", category: "前・接", q: "We will finish the project _______ schedule.", options: ["on", "in", "at", "to"], a: "(A) on", t: "私たちは予定通りにプロジェクトを終える。", e: "on schedule（予定通りに）。(A) onが正解。" },
    { id: "prep", category: "前・接", q: "He is familiar _______ the software.", options: ["to", "with", "for", "at"], a: "(B) with", t: "彼はそのソフトに精通している。", e: "be familiar with 物（～に詳しい）。(B) withが正解。" },
    { id: "prep", category: "前・接", q: "The cafe is open _______ 9 am to 9 pm.", options: ["between", "from", "since", "at"], a: "(B) from", t: "カフェは午前9時から午後9時まで開いている。", e: "from A to B。(B) fromが正解。" },
    { id: "prep", category: "前・接", q: "_______ you need help, please call me.", options: ["Unless", "Although", "If", "Because"], a: "(C) If", t: "もし助けが必要なら電話してください。", e: "条件を表す接続詞。(C) Ifが正解。" },
    { id: "prep", category: "前・接", q: "He is capable _______ doing the job.", options: ["to", "of", "for", "in"], a: "(B) of", t: "彼はその仕事をする能力がある。", e: "be capable of ~ing（～する能力がある）。(B) ofが正解。" },
    { id: "prep", category: "前・接", q: "The meeting was called _______ due to illness.", options: ["in", "out", "off", "up"], a: "(C) off", t: "病気のため会議は中止された。", e: "call off（中止する）。(C) offが正解。" },
    { id: "prep", category: "前・接", q: "We look forward _______ seeing you.", options: ["to", "for", "with", "at"], a: "(A) to", t: "お会いできるのを楽しみにしています。", e: "look forward to ~ing。(A) toが正解。" },
    { id: "prep", category: "前・接", q: "The policy applies _______ everyone.", options: ["for", "to", "with", "at"], a: "(B) to", t: "その方針は全員に適用される。", e: "apply to（～に適用される）。(B) toが正解。" },
    { id: "prep", category: "前・接", q: "_______ the rain, the game continued.", options: ["Although", "Even though", "Despite", "Unless"], a: "(C) Despite", t: "雨にもかかわらず、試合は続いた。", e: "後ろが名詞句なので前置詞。(C) Despiteが正解。" },
    { id: "prep", category: "前・接", q: "Please sign _______ the bottom of the page.", options: ["in", "on", "at", "to"], a: "(C) at", t: "ページの下部に署名してください。", e: "地点を表すat。at the bottom。(C) atが正解。" },
    { id: "prep", category: "前・接", q: "He depends _______ his team.", options: ["in", "at", "on", "for"], a: "(C) on", t: "彼はチームに頼っている。", e: "depend on（～に依存する）。(C) onが正解。" },

    // --- 4. 代名詞・関係詞 (Pronouns & Relative Pronouns) 40問 ---
    { id: "pronoun", category: "代名・関係", q: "Ms. Smith introduced _______ to the new staff.", options: ["she", "her", "herself", "hers"], a: "(C) herself", t: "スミスさんは新スタッフに自己紹介した。", e: "主語と目的語が同一人物なので再帰代名詞。(C) herselfが正解。" },
    { id: "pronoun", category: "代名・関係", q: "This laptop is _______, not yours.", options: ["my", "me", "mine", "myself"], a: "(C) mine", t: "このノートPCは私のもので、あなたのではない。", e: "「私のもの」を表す所有代名詞。(C) mineが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ who wants to join can sign up here.", options: ["Anyone", "Someone", "Whoever", "Everyone"], a: "(A) Anyone", t: "参加したい人は誰でもここで登録できる。", e: "関係代名詞whoの先行詞になれるのはAnyone。(A) Anyoneが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The man _______ car was stolen called the police.", options: ["who", "whom", "whose", "which"], a: "(C) whose", t: "車を盗まれた男性は警察を呼んだ。", e: "先行詞manとcarの所有関係（男性の車）。(C) whoseが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Please check the files _______ are on the desk.", options: ["who", "whose", "whom", "which"], a: "(D) which", t: "机の上にあるファイルを確認してください。", e: "先行詞files（物）に対する主格の関係代名詞。(D) which（またはthat）が正解。" },
    { id: "pronoun", category: "代名・関係", q: "We need to do this by _______.", options: ["us", "our", "ours", "ourselves"], a: "(D) ourselves", t: "私たちはこれを自分たち自身でやる必要がある。", e: "by oneself（独力で）。(D) ourselvesが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ of the two options is acceptable.", options: ["Either", "Both", "All", "None"], a: "(A) Either", t: "2つの選択肢のどちらでも受け入れ可能だ。", e: "動詞がis（単数）なので、単数扱いのEither。(A) Eitherが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The company _______ employees are happy is successful.", options: ["which", "that", "whose", "who"], a: "(C) whose", t: "従業員が幸せな会社は成功する。", e: "会社と従業員の所有関係。(C) whoseが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Give the report to _______ asks for it.", options: ["who", "whom", "whoever", "whomever"], a: "(C) whoever", t: "それを求める人なら誰にでもレポートを渡して。", e: "toの目的語となる名詞節。節の中ではasksの主語が必要。(C) whoeverが正解。" },
    { id: "pronoun", category: "代名・関係", q: "They respected _______ other.", options: ["each", "every", "one", "all"], a: "(A) each", t: "彼らはお互いを尊重しあった。", e: "each other（お互い）。(A) eachが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Is there _______ wrong with the printer?", options: ["something", "anything", "nothing", "everything"], a: "(B) anything", t: "プリンターに何か問題がありますか？", e: "疑問文で「何か」はanything。(B) anythingが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ employees must wear ID badges.", options: ["All", "Every", "Each", "Much"], a: "(A) All", t: "全従業員はIDバッジを着用しなければならない。", e: "複数形employeesに続くのはAll。Every/Eachは単数形。(A) Allが正解。" },
    { id: "pronoun", category: "代名・関係", q: "This is the hotel _______ we stayed last year.", options: ["which", "where", "that", "what"], a: "(B) where", t: "これは私たちが昨年泊まったホテルだ。", e: "場所を表す関係副詞。(B) whereが正解。in whichと同じ。" },
    { id: "pronoun", category: "代名・関係", q: "Those _______ wish to attend should register now.", options: ["who", "which", "whose", "whom"], a: "(A) who", t: "参加希望者は今すぐ登録すべきだ。", e: "Those who（～する人々）。(A) whoが正解。" },
    { id: "pronoun", category: "代名・関係", q: "I like the color of _______ shirt.", options: ["you", "your", "yours", "yourself"], a: "(B) your", t: "私はあなたのシャツの色が好きだ。", e: "名詞shirtを修飾する所有格。(B) yourが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ is responsible for the error.", options: ["Someone", "Anyone", "Others", "Few"], a: "(A) Someone", t: "誰かがそのミスの責任を負っている。", e: "肯定文で単数扱い。(A) Someoneが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The city _______ I was born is small.", options: ["which", "where", "that", "what"], a: "(B) where", t: "私が生まれた町は小さい。", e: "場所の関係副詞。(B) whereが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Most of _______ agreed with the plan.", options: ["they", "them", "their", "themselves"], a: "(B) them", t: "彼らの大部分は計画に同意した。", e: "ofの目的語。(B) themが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ has its own advantages.", options: ["Each", "All", "Both", "Many"], a: "(A) Each", t: "それぞれに独自の利点がある。", e: "単数形hasを受けているので単数扱い。(A) Eachが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The book _______ I bought is interesting.", options: ["who", "whom", "whose", "which"], a: "(D) which", t: "私が買った本は面白い。", e: "先行詞book（物）。(D) which（またはthat）が正解。" },
    { id: "pronoun", category: "代名・関係", q: "Mr. Tanaka, _______ is the CEO, will speak.", options: ["who", "which", "whose", "whom"], a: "(A) who", t: "CEOである田中氏が話をする。", e: "挿入句での主格の関係代名詞。(A) whoが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Please invite _______ you like.", options: ["who", "whomever", "whose", "which"], a: "(B) whomever", t: "好きな人を誰でも招待してください。", e: "inviteの目的語、かつlikeの目的語。(B) whomeverが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Neither of the computers _______ working.", options: ["is", "are", "were", "have"], a: "(A) is", t: "そのコンピュータのどちらも動いていない。", e: "Neither of ... は単数扱いが原則。(A) isが正解。" },
    { id: "pronoun", category: "代名・関係", q: "I did it by _______.", options: ["me", "my", "mine", "myself"], a: "(D) myself", t: "私はそれを独力でやった。", e: "by myself（自分で）。(D) myselfが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The woman _______ to Mr. Jones is my boss.", options: ["talking", "talks", "talked", "talk"], a: "(A) talking", t: "ジョーンズさんと話している女性は私の上司だ。", e: "現在分詞による後置修飾。(A) talkingが正解。" },
    { id: "pronoun", category: "代名・関係", q: "This is _______ I expected.", options: ["that", "which", "what", "who"], a: "(C) what", t: "これは私が予期していたことだ。", e: "先行詞を含む関係代名詞（～なこと）。(C) whatが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ student must submit an essay.", options: ["All", "Every", "Many", "Some"], a: "(B) Every", t: "すべての学生はエッセイを提出しなければならない。", e: "単数形studentに続くのはEvery。(B) Everyが正解。" },
    { id: "pronoun", category: "代名・関係", q: "He hurt _______ while playing soccer.", options: ["him", "his", "himself", "he"], a: "(C) himself", t: "彼はサッカー中に怪我をした。", e: "主語と目的語が同じ。(C) himselfが正解。" },
    { id: "pronoun", category: "代名・関係", q: "There are two rooms, but _______ is available.", options: ["neither", "either", "both", "none"], a: "(A) neither", t: "部屋は2つあるが、どちらも空いていない。", e: "2つのうち「どちらも～ない」。(A) neitherが正解。" },
    { id: "pronoun", category: "代名・関係", q: "It was the best movie _______ I have ever seen.", options: ["who", "whose", "that", "what"], a: "(C) that", t: "それは私が今までに見た中で最高の映画だった。", e: "最上級が先行詞につく場合、thatが好まれる。(C) thatが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ other company offers such benefits.", options: ["No", "None", "Not", "Nothing"], a: "(A) No", t: "他のどの会社もそのような福利厚生を提供していない。", e: "名詞companyを修飾する否定語。(A) Noが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Please inform _______ of any changes.", options: ["we", "us", "our", "ours"], a: "(B) us", t: "変更があれば私たちに知らせてください。", e: "動詞informの目的語。(B) usが正解。" },
    { id: "pronoun", category: "代名・関係", q: "Is this bag _______?", options: ["you", "your", "yours", "yourself"], a: "(C) yours", t: "このバッグはあなたのですか？", e: "所有代名詞。(C) yoursが正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ makes him happy is music.", options: ["That", "Which", "What", "Who"], a: "(C) What", t: "彼を幸せにするものは音楽だ。", e: "主語になる関係代名詞節。(C) Whatが正解。" },
    { id: "pronoun", category: "代名・関係", q: "We enjoyed _______ at the party.", options: ["us", "our", "ours", "ourselves"], a: "(D) ourselves", t: "私たちはパーティーで楽しんだ。", e: "enjoy oneself（楽しむ）。(D) ourselvesが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The project _______ I am working on is difficult.", options: ["who", "whose", "whom", "which"], a: "(D) which", t: "私が取り組んでいるプロジェクトは難しい。", e: "onの目的語となる関係代名詞。(D) which（またはthat）が正解。" },
    { id: "pronoun", category: "代名・関係", q: "_______ of the employees attended the seminar.", options: ["Almost", "Most", "Much", "Every"], a: "(B) Most", t: "従業員の大部分がセミナーに出席した。", e: "Most of ... 。Almostは副詞なので直接つなげない。(B) Mostが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The reason _______ he left is unclear.", options: ["which", "why", "that", "what"], a: "(B) why", t: "彼が去った理由は不明だ。", e: "理由の関係副詞。(B) whyが正解。" },
    { id: "pronoun", category: "代名・関係", q: "I have _______ money left.", options: ["no", "none", "not", "nothing"], a: "(A) no", t: "私にはお金が全く残っていない。", e: "名詞moneyを修飾。(A) noが正解。" },
    { id: "pronoun", category: "代名・関係", q: "The car _______ tire is flat is mine.", options: ["who", "whose", "which", "that"], a: "(B) whose", t: "タイヤがパンクしている車は私のだ。", e: "所有格の関係代名詞。(B) whoseが正解。" },

    // --- 5. 語彙・熟語 (Vocabulary) 40問 ---
    { id: "vocab", category: "語彙", q: "The company will _______ the costs.", options: ["reimburse", "reimbursement", "reimbursing", "reimbursed"], a: "(A) reimburse", t: "会社は費用を払い戻す。", e: "動詞が必要。払い戻す＝reimburse。(A) reimburseが正解。" },
    { id: "vocab", category: "語彙", q: "We entered into a _______ agreement.", options: ["tentative", "tentatively", "tentativeness", "tentation"], a: "(A) tentative", t: "私たちは仮契約を結んだ。", e: "名詞agreementを修飾する形容詞。(A) tentative（仮の）が正解。" },
    { id: "vocab", category: "語彙", q: "The schedule is _______ to change.", options: ["subject", "object", "project", "inject"], a: "(A) subject", t: "スケジュールは変更される可能性がある。", e: "be subject to（～の対象となる、～しやすい）。(A) subjectが正解。" },
    { id: "vocab", category: "語彙", q: "Please _______ the attached file.", options: ["review", "viewing", "scenery", "look"], a: "(A) review", t: "添付ファイルを確認してください。", e: "動詞が必要。review（よく調べる、確認する）。(A) reviewが正解。" },
    { id: "vocab", category: "語彙", q: "He is a _______ candidate for the job.", options: ["promise", "promising", "promised", "promises"], a: "(B) promising", t: "彼はその仕事の有望な候補者だ。", e: "形容詞promising（前途有望な）。(B) promisingが正解。" },
    { id: "vocab", category: "語彙", q: "We need to _______ the problem immediately.", options: ["address", "mail", "send", "speak"], a: "(A) address", t: "私たちは直ちにその問題に対処する必要がある。", e: "address a problem（問題に対処する）。(A) addressが正解。" },
    { id: "vocab", category: "語彙", q: "The hotel is _______ located near the station.", options: ["convention", "convenience", "conveniently", "convenient"], a: "(C) conveniently", t: "そのホテルは駅近くの便利な場所にある。", e: "locatedを修飾する副詞。(C) conveniently（便利に）が正解。" },
    { id: "vocab", category: "語彙", q: "Please _______ your seatbelts.", options: ["fasten", "fast", "fasting", "fastener"], a: "(A) fasten", t: "シートベルトを締めてください。", e: "動詞fasten（締める）。(A) fastenが正解。" },
    { id: "vocab", category: "語彙", q: "The seminar was very _______.", options: ["inform", "information", "informative", "informer"], a: "(C) informative", t: "セミナーはとても有益だった。", e: "補語になる形容詞。(C) informative（有益な）が正解。" },
    { id: "vocab", category: "語彙", q: "We specialize _______ customized software.", options: ["at", "in", "on", "to"], a: "(B) in", t: "私たちは特注ソフトを専門としている。", e: "specialize in（～を専門とする）。(B) inが正解。" },
    { id: "vocab", category: "語彙", q: "He _______ as the CEO last year.", options: ["resigned", "retired", "served", "appointed"], a: "(C) served", t: "彼は昨年CEOを務めた。", e: "serve as（～として務める）。(C) servedが正解。resigned/retiredならfromが必要。" },
    { id: "vocab", category: "語彙", q: "The flight was _______ due to snow.", options: ["delay", "delayed", "delays", "delaying"], a: "(B) delayed", t: "雪のためフライトは遅れた。", e: "受動態。(B) delayedが正解。" },
    { id: "vocab", category: "語彙", q: "I would like to _______ a reservation.", options: ["do", "make", "take", "get"], a: "(B) make", t: "予約をしたいのですが。", e: "make a reservation（予約する）。(B) makeが正解。" },
    { id: "vocab", category: "語彙", q: "The results exceeded our _______.", options: ["expect", "expected", "expectations", "expecting"], a: "(C) expectations", t: "結果は私たちの期待を超えた。", e: "名詞。(C) expectations（期待）が正解。" },
    { id: "vocab", category: "語彙", q: "This ticket is _______ for two days.", options: ["valid", "value", "validate", "validation"], a: "(A) valid", t: "このチケットは2日間有効だ。", e: "形容詞valid（有効な）。(A) validが正解。" },
    { id: "vocab", category: "語彙", q: "We accept credit cards _______ payment.", options: ["as", "for", "to", "by"], a: "(A) as", t: "支払としてクレジットカードを受け付けている。", e: "accept A as B。(A) asが正解。" },
    { id: "vocab", category: "語彙", q: "Please _______ the enclosed document.", options: ["refer", "look", "see", "review"], a: "(D) review", t: "同封の書類を確認してください。", e: "referはtoが必要。lookはatが必要。(D) review（確認する）が正解。" },
    { id: "vocab", category: "語彙", q: "The project is ahead of _______.", options: ["schedule", "scheduled", "scheduling", "schedules"], a: "(A) schedule", t: "プロジェクトは予定より進んでいる。", e: "ahead of schedule（予定より早く）。(A) scheduleが正解。" },
    { id: "vocab", category: "語彙", q: "We are _______ to announce the merger.", options: ["please", "pleased", "pleasing", "pleasure"], a: "(B) pleased", t: "合併を発表できることを嬉しく思います。", e: "be pleased to（～して嬉しい）。(B) pleasedが正解。" },
    { id: "vocab", category: "語彙", q: "He is highly _______ for the position.", options: ["quality", "qualify", "qualified", "qualification"], a: "(C) qualified", t: "彼はその職に非常に適任だ。", e: "be qualified for（～の資格がある、適任である）。(C) qualifiedが正解。" },
    { id: "vocab", category: "語彙", q: "The cost is _______ high.", options: ["prohibit", "prohibition", "prohibitive", "prohibitively"], a: "(D) prohibitively", t: "費用は法外に高い。", e: "highを修飾する副詞。prohibitively high（手が出ないほど高い）。(D) prohibitivelyが正解。" },
    { id: "vocab", category: "語彙", q: "Please _______ the instructions carefully.", options: ["follow", "go", "run", "walk"], a: "(A) follow", t: "説明書に注意深く従ってください。", e: "follow instructions（指示に従う）。(A) followが正解。" },
    { id: "vocab", category: "語彙", q: "The demand _______ new cars is decreasing.", options: ["of", "for", "to", "at"], a: "(B) for", t: "新車の需要は減少している。", e: "demand for（～への需要）。(B) forが正解。" },
    { id: "vocab", category: "語彙", q: "We arrived _______ at the airport.", options: ["shortly", "lately", "briefly", "promptly"], a: "(D) promptly", t: "私たちはきっかりに（または迅速に）空港に着いた。", e: "文脈的にpromptly（時間通りに、迅速に）が適切。shortlyはsoonの意味。(D) promptlyが正解。" },
    { id: "vocab", category: "語彙", q: "The meeting will _______ at 10 AM.", options: ["commence", "commend", "comment", "commerce"], a: "(A) commence", t: "会議は午前10時に始まる。", e: "commence（開始する）。(A) commenceが正解。" },
    { id: "vocab", category: "語彙", q: "He gave a _______ explanation.", options: ["brief", "shortly", "small", "little"], a: "(A) brief", t: "彼は簡潔な説明をした。", e: "brief explanation（簡潔な説明）。(A) briefが正解。" },
    { id: "vocab", category: "語彙", q: "Access is _______ to staff members.", options: ["restrict", "restricted", "restricting", "restriction"], a: "(B) restricted", t: "アクセスはスタッフに制限されている。", e: "be restricted to（～に制限されている）。(B) restrictedが正解。" },
    { id: "vocab", category: "語彙", q: "The warranty _______ next month.", options: ["expires", "inspires", "aspires", "respires"], a: "(A) expires", t: "保証は来月期限切れになる。", e: "expire（期限が切れる）。(A) expiresが正解。" },
    { id: "vocab", category: "語彙", q: "They agreed _______ the terms.", options: ["to", "with", "on", "at"], a: "(A) to", t: "彼らは条件に同意した。", e: "agree to（提案・条件に同意する）。agree withは人。(A) toが正解。" },
    { id: "vocab", category: "語彙", q: "The rent includes _______.", options: ["utilize", "utilities", "utility", "utilization"], a: "(B) utilities", t: "家賃には光熱費が含まれている。", e: "utilities（公共料金、光熱費）。(B) utilitiesが正解。" },
    { id: "vocab", category: "語彙", q: "Please fill _______ the form.", options: ["in", "on", "at", "to"], a: "(A) in", t: "用紙に記入してください。", e: "fill in / fill out（記入する）。(A) inが正解。" },
    { id: "vocab", category: "語彙", q: "He is in _______ of the department.", options: ["charge", "load", "head", "control"], a: "(A) charge", t: "彼はその部門の担当（責任者）だ。", e: "in charge of（～を担当して）。(A) chargeが正解。" },
    { id: "vocab", category: "語彙", q: "The product is out of _______.", options: ["stack", "stick", "stock", "struck"], a: "(C) stock", t: "その製品は在庫切れだ。", e: "out of stock（在庫切れ）。(C) stockが正解。" },
    { id: "vocab", category: "語彙", q: "We place a high _______ on quality.", options: ["prior", "priority", "prioritize", "primarily"], a: "(B) priority", t: "私たちは品質を最優先している。", e: "place a priority on（～を優先する）。(B) priorityが正解。" },
    { id: "vocab", category: "語彙", q: "Please keep me _______.", options: ["post", "posted", "posting", "poster"], a: "(B) posted", t: "随時連絡をください（最新情報を伝えてください）。", e: "keep someone posted（～に随時知らせる）。(B) postedが正解。" },
    { id: "vocab", category: "語彙", q: "The train is bound _______ Tokyo.", options: ["to", "for", "at", "in"], a: "(B) for", t: "この電車は東京行きだ。", e: "bound for（～行き）。(B) forが正解。" },
    { id: "vocab", category: "語彙", q: "He _______ a speech yesterday.", options: ["took", "did", "delivered", "spoke"], a: "(C) delivered", t: "彼は昨日スピーチをした。", e: "deliver a speech（スピーチをする）。make/giveも可。(C) deliveredが正解。" },
    { id: "vocab", category: "語彙", q: "I am _______ to help you.", options: ["willing", "will", "willpower", "willingly"], a: "(A) willing", t: "喜んでお手伝いします。", e: "be willing to（～する気がある、喜んで～する）。(A) willingが正解。" },
    { id: "vocab", category: "語彙", q: "The flight departs _______ Gate 5.", options: ["at", "in", "from", "to"], a: "(C) from", t: "フライトは5番ゲートから出発する。", e: "depart from（～から出発する）。(C) fromが正解。" },
    { id: "vocab", category: "語彙", q: "Please _______ your receipt.", options: ["retain", "remain", "detain", "contain"], a: "(A) retain", t: "レシートを保管しておいてください。", e: "retain（保持する、保管する）。(A) retainが正解。" },
];

// --- ロジック部分 ---

let cardData = [...allCardData];
let currentIndex = 0;

// タイマー用変数
let startTime;
let timerInterval;
let isTimerRunning = false;

const cardElement = document.getElementById('flashcard');
const categoryEl = document.getElementById('category');
const questionTextEl = document.getElementById('question-text');
const optA = document.getElementById('opt-a');
const optB = document.getElementById('opt-b');
const optC = document.getElementById('opt-c');
const optD = document.getElementById('opt-d');
const answerEl = document.getElementById('answer');
const translationEl = document.getElementById('translation');
const explanationEl = document.getElementById('explanation');
const progressEl = document.getElementById('progress');
const timerEl = document.getElementById('timer');

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - startTime) / 1000;
        timerEl.textContent = elapsedTime.toFixed(2);
    }, 10);
}

function stopTimer() {
    if (isTimerRunning) {
        clearInterval(timerInterval);
        isTimerRunning = false;
    }
}

function filterCards() {
    const select = document.getElementById('unit-select');
    const selectedUnit = select.value;

    if (selectedUnit === 'all') {
        cardData = [...allCardData];
    } else {
        cardData = allCardData.filter(item => item.id === selectedUnit);
    }

    currentIndex = 0;
    shuffleCards(); 
}

function updateCard() {
    cardElement.classList.remove('is-flipped');

    setTimeout(() => {
        const data = cardData[currentIndex];
        updateCategoryColor(data.id);
        
        categoryEl.textContent = data.category;
        questionTextEl.textContent = data.q;
        optA.textContent = data.options[0];
        optB.textContent = data.options[1];
        optC.textContent = data.options[2];
        optD.textContent = data.options[3];
        
        answerEl.textContent = data.a;
        translationEl.textContent = data.t;
        explanationEl.innerHTML = data.e;
        progressEl.textContent = `${currentIndex + 1} / ${cardData.length}`;

        startTimer();
    }, 200);
}

function updateCategoryColor(id) {
    const colors = {
        pos: "#3498db",      // 青
        verb: "#e74c3c",     // 赤
        prep: "#f1c40f",     // 黄
        pronoun: "#9b59b6",  // 紫
        vocab: "#2ecc71"     // 緑
    };
    categoryEl.style.backgroundColor = colors[id] || "#34495e";
}

function flipCard(event) {
    if (!cardElement.classList.contains('is-flipped')) {
        stopTimer();
    }
    cardElement.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cardData.length - 1) {
        currentIndex++;
        updateCard();
    } else {
        const loop = confirm("最後の問題です。最初に戻りますか？");
        if(loop) {
            currentIndex = 0;
            updateCard();
        }
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    for (let i = cardData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardData[i], cardData[j]] = [cardData[j], cardData[i]];
    }
    currentIndex = 0;
    updateCard();
}

// 初期化
updateCard();