const GLOSSARY = [
 {
  "id": "company-code",
  "kr": "회사코드",
  "en": "Company Code",
  "abbr": "",
  "desc": "재무회계를 독립적으로 결산할 수 있는 가장 작은 조직 단위. 전표가 이 단위로 끊어지고, 재무제표도 회사코드별로 나온다.",
  "area": "org",
  "items": [
   "org-company-code",
   "org-ccode-company"
  ],
  "terms": [
   "company",
   "chart-of-accounts"
  ]
 },
 {
  "id": "company",
  "kr": "회사",
  "en": "Company",
  "abbr": "",
  "desc": "여러 회사코드를 묶는 최상위 조직 단위. 연결재무제표의 기준이 된다. 회사 간 거래가 일어나면 전표에 상대 회사(Trading Partner, 거래상대방)를 찍어 두어야 한다. 이 정보가 있어야 연결 결산 때 그룹 내부거래를 찾아내 상계할 수 있다.",
  "area": "org",
  "items": [
   "org-company",
   "org-ccode-company"
  ],
  "terms": [
   "company-code",
   "intercompany"
  ]
 },
 {
  "id": "chart-of-accounts",
  "kr": "계정과목표",
  "en": "Chart of Accounts",
  "abbr": "COA",
  "desc": "G/L 계정들의 전체 목록표. 회사코드는 반드시 하나의 계정과목표에 연결되어야 전표를 칠 수 있다.",
  "area": "org",
  "items": [
   "org-ccode-company"
  ],
  "terms": [
   "company-code",
   "gl-account"
  ]
 },
 {
  "id": "account-type",
  "kr": "계정유형",
  "en": "Account Type",
  "abbr": "",
  "desc": "SAP에서 '계정'은 G/L계정만이 아니라 고객·공급처·자산·자재까지 포함한 넓은 개념이다. 이 다섯 가지를 구분하는 코드가 계정유형이며, 전표의 성격이 여기서 갈린다.",
  "area": "aa",
  "items": [
   "gl-acct-group"
  ],
  "terms": [
   "gl-account",
   "business-partner",
   "reconciliation-account",
   "sub-ledger"
  ]
 },
 {
  "id": "account-group",
  "kr": "계정그룹",
  "en": "Account Group",
  "abbr": "",
  "desc": "비슷한 성격의 계정들을 묶는 틀이다. G/L계정의 계정그룹은 전표 입력 화면에 어떤 필드가 나오는지(필드상태)를 좌우한다.",
  "area": "gl",
  "items": [
   "gl-acct-group"
  ],
  "terms": [
   "gl-account",
   "field-status"
  ]
 },
 {
  "id": "account-assignment",
  "kr": "계정지정",
  "en": "Account Assignment",
  "abbr": "",
  "desc": "비용이 어느 코스트센터·오더에 귀속되는지 찍어주는 정보다. FI 전표 한 줄에 CO 귀속 정보를 함께 넣는 것이 계정지정이다.",
  "area": "co",
  "items": [
   "xmod-obyc",
   "xmod-assetpo",
   "co-okb9"
  ],
  "terms": [
   "cost-center",
   "internal-order",
   "cost-element"
  ],
  "menus": [
   "MIGO",
   "MIRO"
  ]
 },
 {
  "id": "additional-account-assignment",
  "kr": "추가 계정지정",
  "en": "Additional Account Assignment",
  "abbr": "",
  "desc": "기본 계정지정 외에 보조적으로 한 번 더 귀속을 나누는 기능이다. 예를 들어 한 비용을 두 부서에 나눠 보고 싶을 때 쓴다.",
  "area": "gl",
  "items": [
   "xmod-obyc",
   "gl-docsplit"
  ],
  "terms": [
   "account-assignment",
   "cost-center"
  ],
  "menus": [
   "MIGO"
  ]
 },
 {
  "id": "clearing",
  "kr": "반제",
  "en": "Clearing",
  "abbr": "",
  "desc": "미결항목의 짝을 맞춰 '정리 완료'로 만드는 과정이다. 고객이 외상값을 갚으면, 미결로 남아 있던 송장 항목과 입금 항목을 반제해서 둘 다 미결에서 사라지게 한다.",
  "area": "gl",
  "items": [
   "gl-clear-prep"
  ],
  "terms": [
   "open-item-management",
   "residual-item",
   "partial-payment",
   "noted-item"
  ],
  "menus": [
   "F-04",
   "FBRA",
   "F-30",
   "F-51",
   "F.13"
  ]
 },
 {
  "id": "clearing-account",
  "kr": "중간계정",
  "en": "Clearing Account",
  "abbr": "",
  "desc": "돈이나 물건이 잠시 거쳐 가는 계정이다. GR/IR처럼 입고와 송장이 따로 들어올 때, 두 쪽이 맞을 때까지 금액을 임시로 묶어 둔다. 은행명세서 대사의 입금·출금 청산계정(클리어링계정)이나 자산 회계의 기술적 상계계정과는 다른 자리다.",
  "area": "gl",
  "items": [
   "gl-clear-prep"
  ],
  "terms": [
   "gr-ir",
   "clearing",
   "reconciliation-account",
   "bank-clearing-account",
   "technical-clearing-account",
   "cross-company-clearing-account"
  ],
  "menus": [
   "F.13"
  ]
 },
 {
  "id": "cross-company-clearing-account",
  "kr": "회사 간 전기 상계계정",
  "en": "Cross-Company Clearing Account",
  "abbr": "OBYA",
  "desc": "한 전표가 두 회사코드에 걸치면 SAP은 회사코드마다 전표를 하나씩 만들고, 각 전표가 맞도록 회사 간 채권·채무 라인을 자동으로 넣는다. 그 라인이 잡히는 계정이 상계계정이고, 회사코드 쌍마다 OBYA에서 정한다. G/L 계정(전기키 40/50)이나 고객·구매처 계정으로 잡을 수 있다. 회사코드 쌍마다 OBYA 항목은 하나만 있다. 거래상대방은 상계 라인에 시스템이 자동으로 채운다. GR/IR 중간계정과는 다른 자리다.",
  "area": "gl",
  "items": [],
  "terms": [
   "intercompany",
   "intercompany-elimination",
   "clearing-account"
  ]
 },
 {
  "id": "clearing-procedure",
  "kr": "반제절차",
  "en": "Clearing Procedure",
  "abbr": "",
  "desc": "어떤 기준으로 미결항목들의 짝을 찾을지 정한 규칙이다. 금액·지급조건 등이 자동으로 맞으면 시스템이 알아서 반제한다.",
  "area": "gl",
  "items": [
   "gl-clear-prep"
  ],
  "terms": [
   "clearing",
   "open-item-management"
  ],
  "menus": [
   "F.13"
  ]
 },
 {
  "id": "document",
  "kr": "전표",
  "en": "Document",
  "abbr": "",
  "desc": "SAP에서 일어나는 모든 회계 기록의 기본 단위다. 하나의 전표는 헤더(누가·언제·무슨 거래)와 여러 개의 개별항목(어느 계정에 얼마)으로 이루어진다.",
  "area": "gl",
  "items": [
   "gl-doc-type"
  ],
  "terms": [
   "document-type",
   "document-header",
   "line-item",
   "posting-key"
  ]
 },
 {
  "id": "document-type",
  "kr": "전표유형",
  "en": "Document Type",
  "abbr": "",
  "desc": "전표의 종류를 구분하는 2자리 코드다. 전표유형이 정해지면 번호범위와 전기할 수 있는 계정유형이 자동으로 따라온다. (예: DR 고객송장, KR 공급처송장)",
  "area": "gl",
  "items": [
   "gl-doc-type",
   "gl-doc-number"
  ],
  "terms": [
   "document",
   "document-number",
   "account-type"
  ],
  "menus": [
   "MIRO"
  ]
 },
 {
  "id": "document-header",
  "kr": "전표헤더",
  "en": "Document Header",
  "abbr": "",
  "desc": "전표의 머리 부분이다. 전표일자·전기일자·전표유형·통화처럼 전표 전체에 공통으로 적용되는 정보가 들어간다.",
  "area": "gl",
  "items": [
   "gl-doc-type"
  ],
  "terms": [
   "document",
   "line-item",
   "document-date",
   "document-currency"
  ]
 },
 {
  "id": "document-number",
  "kr": "전표번호",
  "en": "Document Number",
  "abbr": "",
  "desc": "전표마다 붙는 고유 번호다. 번호범위 설정에서 전표유형별로 번호 구간을 미리 정해 두면, 전기할 때 자동으로 채번된다.",
  "area": "gl",
  "items": [
   "gl-doc-number"
  ],
  "terms": [
   "document",
   "document-type",
   "number-range"
  ],
  "menus": [
   "MIRO"
  ]
 },
 {
  "id": "document-currency",
  "kr": "전표통화",
  "en": "Document Currency",
  "abbr": "",
  "desc": "전표에 찍힌 원래 통화다. 달러로 거래했다면 전표통화는 USD, 회사코드의 현지통화(KRW) 금액은 환율을 적용해 따로 계산된다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document",
   "local-currency",
   "foreign-currency-valuation"
  ]
 },
 {
  "id": "document-date",
  "kr": "증빙일자",
  "en": "Document Date",
  "abbr": "",
  "desc": "실제 거래가 일어난 날짜, 즉 증빙서류에 적힌 날짜다. 전기를 어느 회계기간에 넣을지 정하는 전기일자와는 다른 개념이다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document",
   "document-header",
   "posting-period"
  ]
 },
 {
  "id": "document-principle",
  "kr": "전표생성원칙",
  "en": "Document Principle",
  "abbr": "",
  "desc": "전표를 만들 때 지켜야 하는 기본 규칙이다. 차변 합계와 대변 합계가 맞아야 하고, 한 전표는 하나의 회사코드에만 속한다는 식의 원칙들이다.",
  "area": "gl",
  "items": [
   "gl-docsplit"
  ],
  "terms": [
   "document",
   "line-item",
   "company-code"
  ]
 },
 {
  "id": "change-document",
  "kr": "변경문서",
  "en": "Change Document",
  "abbr": "",
  "desc": "마스터데이터나 전표가 바뀌면 누가·언제·무엇을 바꿨는지 자동으로 남기는 변경 이력이다. 헤더는 CDHDR, 항목은 CDPOS 테이블에 남는다. 감사 추적의 근거가 된다.",
  "area": "gl",
  "items": [
   "gl-doc-change"
  ],
  "terms": [
   "document",
   "business-partner"
  ],
  "menus": [
   "FB02"
  ]
 },
 {
  "id": "field-status",
  "kr": "필드상태",
  "en": "Field Status",
  "abbr": "",
  "desc": "전표 입력 화면에서 각 필드를 필수·선택·숨김 중 어떻게 보여줄지 정하는 설정이다. 필드상태그룹(OBC4)과 전기키의 조합으로 최종 필드상태가 결정된다.",
  "area": "gl",
  "items": [
   "gl-field-status",
   "gl-field-status-assign"
  ],
  "terms": [
   "account-group",
   "posting-key",
   "gl-account"
  ]
 },
 {
  "id": "coding-block",
  "kr": "코딩블록",
  "en": "Coding Block",
  "abbr": "",
  "desc": "전표에 조직·기준·거래 정보 외의 추가 핵심정보를 담는 확장 필드 묶음이다. S/4HANA에서 필드를 추가하려면 OKX3 Add Field로 만들고 CDS 뷰를 수정한 뒤 Add Field BI와 Add Control Entries를 거친다. 탐색도움말은 최초 생성 시 함께 고려해야 하고, 필드는 CHAR로 등록한다. NUM으로 등록했다가 전표펑션이 CHAR만 처리한다는 걸 알고 데이터요소 속성을 바꾸면, 물려있는 표준테이블이 많아 부분활성화가 될 수 있고 덤프까지 떨어질 수 있다. 부분활성화된 테이블·뷰·데이터요소를 찾아 정리한 뒤 다시 활성화한다. 차기이월 때는 FINSV_ACDOC_FCT에서 이월 열을 켜야 필드가 풀리지 않는다. 코딩블록으로 만든 사용자 정의 필드는 구매오더의 계정지정에 넣은 값이 입고·송장·지급까지 이어진다. 다만 G/L 라인 항목에만 적용되고 자산·채권·채무 항목에는 안 되며, 최대 20개 필드·합계 400자, CHAR·NUMC만 쓸 수 있다.",
  "area": "gl",
  "items": [],
  "terms": [
   "field-status",
   "document",
   "line-item"
  ]
 },
 {
  "id": "posting-key",
  "kr": "전기키",
  "en": "Posting Key",
  "abbr": "",
  "desc": "전표 개별항목 한 줄의 성격을 정하는 2자리 숫자다. 차변인지 대변인지, 어떤 계정유형에 전기하는지, 입력 화면 레이아웃은 무엇인지가 전기키 하나로 결정된다.",
  "area": "gl",
  "items": [
   "gl-posting-key"
  ],
  "terms": [
   "document",
   "line-item",
   "account-type",
   "field-status"
  ]
 },
 {
  "id": "posting-period",
  "kr": "전기기간",
  "en": "Posting Period",
  "abbr": "",
  "desc": "전기를 허용하는 회계기간이다. 월마감이 끝나면 지난 기간을 닫아 더 이상 전기가 안 되게 막는다. 보통 당월과 다음 달만 열어 둔다.",
  "area": "gl",
  "items": [
   "gl-posting-period",
   "gl-pp-variant"
  ],
  "terms": [
   "document-date",
   "fiscal-year-variant"
  ],
  "menus": [
   "OB52",
   "MMPV",
   "MMRV"
  ]
 },
 {
  "id": "ledger",
  "kr": "원장",
  "en": "Ledger",
  "abbr": "",
  "desc": "전표들을 모아 두는 장부 단위다. S/4HANA에서는 회계기준별로 원장을 여러 개 둘 수 있고(예: K-IFRS용, 세무용), 전표는 원장별로 따로 집계된다.",
  "area": "gl",
  "items": [
   "gl-ledger",
   "gl-ledger-group"
  ],
  "terms": [
   "general-ledger",
   "ledger-group",
   "universal-journal"
  ],
  "menus": [
   "FAGLB03",
   "FAGLL03",
   "FBL3N",
   "S_ALR_87012282",
   "FAGL_FCV"
  ]
 },
 {
  "id": "general-ledger",
  "kr": "총계정원장",
  "en": "General Ledger",
  "abbr": "G/L",
  "desc": "모든 회계 거래가 최종으로 모이는 대표 장부다. 고객·공급처 같은 보조원장의 합계가 조정계정을 통해 G/L로 자동 반영된다.",
  "area": "gl",
  "items": [
   "gl-ledger"
  ],
  "terms": [
   "ledger",
   "sub-ledger",
   "reconciliation-account",
   "gl-account"
  ],
  "menus": [
   "FAGLB03",
   "FAGLL03",
   "FBL3N",
   "S_ALR_87012282",
   "FAGL_FCV"
  ]
 },
 {
  "id": "special-purpose-ledger",
  "kr": "SPL : Special Purpose Ledger",
  "en": "Special Purpose Ledger",
  "abbr": "SPL",
  "desc": "예전 GLT0 시절에 많이 사용한 원장 방식. 표준 총계정원장으로는 분석이 안 되는 보고가 필요할 때 고객이 직접 원장을 정의해 쓰던 기능이다(FI-SL). 보고 목적에 맞는 계정지정 대상과 필드로 원장을 만들고 FI·CO·MM·SD 등에서 실시간이나 배치로 값을 받아 Report Painter/Writer로 보고했다. 다른 통화나 회계연도 변형으로 보는 보고, 경영 보고용 재집계가 대표적 쓰임새였다. New GL과 ACDOCA가 들어오면서 통합되었으며, S/4HANA의 Extension Ledger와는 다른 개념이다.",
  "area": "gl",
  "items": [],
  "terms": [
   "general-ledger"
  ],
  "menus": []
 },
 {
  "id": "simulation-ledger",
  "kr": "시뮬레이션 원장",
  "en": "Simulation Ledger",
  "abbr": "",
  "desc": "Extension Ledger의 한 종류로, 외화평가(FAGL_FCV)처럼 실제 전기 전에 결과를 미리 볼 때 쓰는 원장이다. FINSC_LEDGER에서 정의해 평가영역·회계원칙에 연결해 두면 FAGL_FCV 선택 화면에서 지정할 수 있다. 테스트 모드처럼 보이지만 ACDOCA에 S로 시작하는 문서가 실제로 생겨 리포트로 분석할 수 있고, 리셋·삭제 실행으로 지울 수 있다. 특수목적원장(SPL)과는 다른 개념이다.",
  "area": "close",
  "items": [],
  "terms": [
   "ledger",
   "general-ledger",
   "special-purpose-ledger"
  ],
  "menus": [
   "FAGL_FCV",
   "FAGLL03"
  ]
 },
 {
  "id": "line-item",
  "kr": "개별항목",
  "en": "Line Item",
  "abbr": "",
  "desc": "전표를 구성하는 한 줄 한 줄의 명세다. 각 개별항목에는 계정·금액·전기키·텍스트 같은 정보가 들어간다.",
  "area": "gl",
  "items": [
   "gl-posting-key"
  ],
  "terms": [
   "document",
   "posting-key",
   "document-header"
  ],
  "menus": [
   "FBL3N",
   "FD10N",
   "FBL5N",
   "S_ALR_87012172",
   "FBL1N"
  ]
 },
 {
  "id": "open-item-management",
  "kr": "미결항목관리",
  "en": "Open Item Management",
  "abbr": "",
  "desc": "나중에 반제로 정리해야 하는 항목들을 '미결' 상태로 따로 관리하는 방식이다. 고객·공급처 계정과 GR/IR 계정이 대표적이며, 미결항목이 있는 계정은 잔액이 아니라 미결 합계로 관리된다.",
  "area": "gl",
  "items": [
   "gl-clear-prep"
  ],
  "terms": [
   "clearing",
   "reconciliation-account",
   "gr-ir",
   "noted-item"
  ],
  "menus": [
   "F.13"
  ]
 },
 {
  "id": "reconciliation-account",
  "kr": "조정계정",
  "en": "Reconciliation Account",
  "abbr": "",
  "desc": "보조원장(고객·공급처·자산)의 합계를 G/L에 자동으로 반영해주는 연결 계정이다. 이 계정에는 직접 전표를 칠 수 없고, 보조원장에서 전기가 일어날 때만 자동 반영된다.",
  "area": "ap",
  "items": [
   "ap-recon",
   "ar-recon"
  ],
  "terms": [
   "sub-ledger",
   "general-ledger",
   "account-type"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "special-gl-indicator",
  "kr": "특수G/L표시자",
  "en": "Special G/L Indicator",
  "abbr": "",
  "desc": "일반 거래와 성격이 다른 거래(선금·어음 등)를 구분하는 한 자리 코드다. 같은 고객이라도 선금은 별도 조정계정에 쌓이게 하려는 장치다.",
  "area": "bank",
  "items": [
   "ap-vendor-group",
   "ar-cust-group"
  ],
  "terms": [
   "special-gl-account",
   "statistical-offsetting-entry",
   "free-offsetting-entry",
   "down-payment",
   "reconciliation-account"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "special-gl-account",
  "kr": "특수G/L계정",
  "en": "Special G/L Account",
  "abbr": "",
  "desc": "선금·어음처럼 일반 채권·채무와 따로 보고 싶은 거래를 모아 두는 별도 조정계정이다. 특수G/L표시자와 세트로 움직인다.",
  "area": "bank",
  "items": [
   "ap-recon",
   "ar-recon"
  ],
  "terms": [
   "special-gl-indicator",
   "statistical-offsetting-entry",
   "free-offsetting-entry",
   "down-payment",
   "reconciliation-account"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "statistical-offsetting-entry",
  "kr": "자동 통계 상계전기",
  "en": "Automatic Offsetting Entry (Statistical)",
  "abbr": "",
  "desc": "특별GL의 한 유형이다. 미리 정한 상계계정으로 2라인을 전기한다. 지급보증·보증금이 여기다.",
  "area": "bank",
  "items": [],
  "terms": [
   "noted-item",
   "free-offsetting-entry",
   "special-gl-indicator",
   "special-gl-account"
  ]
 },
 {
  "id": "free-offsetting-entry",
  "kr": "자유 정의 상계전기",
  "en": "Free Offsetting Entry",
  "abbr": "",
  "desc": "특별GL의 한 유형이다. 입력할 때 상계할 총계정원장 계정을 직접 정하는 2라인 전기다.",
  "area": "bank",
  "items": [],
  "terms": [
   "noted-item",
   "statistical-offsetting-entry",
   "special-gl-indicator",
   "special-gl-account"
  ]
 },
 {
  "id": "telegraphic-transfer",
  "kr": "전신환",
  "en": "Telegraphic Transfer",
  "abbr": "T/T",
  "desc": "은행 계좌로 직접 송금하는 결제 방식이다. 선 T/T는 선적 전 지급, 후 T/T는 선적 뒤 지급(O/A)이다.",
  "area": "bank",
  "items": [],
  "terms": [
   "letter-of-credit",
   "documentary-collection"
  ]
 },
 {
  "id": "letter-of-credit",
  "kr": "신용장",
  "en": "Letter of Credit",
  "abbr": "L/C",
  "desc": "은행이 지급을 보증하는 결제 방식이다. 일람불(At sight)과 유산스(Usance)는 신용장 안에서의 지급 시점 구분이다.",
  "area": "bank",
  "items": [],
  "terms": [
   "telegraphic-transfer",
   "documentary-collection",
   "at-sight",
   "usance"
  ]
 },
 {
  "id": "documentary-collection",
  "kr": "추심",
  "en": "Documentary Collection",
  "abbr": "",
  "desc": "은행이 선적서류를 건네며 대금을 받는 결제 방식이다. 지급인도(D/P)는 서류와 바꾼 그 자리에서 대금을 받고, 인수인도(D/A)는 어음을 인수한 뒤 만기일에 받는다.",
  "area": "bank",
  "items": [],
  "terms": [
   "telegraphic-transfer",
   "letter-of-credit",
   "bill-of-exchange"
  ]
 },
 {
  "id": "at-sight",
  "kr": "일람불",
  "en": "At Sight",
  "abbr": "",
  "desc": "신용장 안의 지급 시점 구분이다. 서류를 인수하는 즉시 대금을 지급한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "usance",
   "letter-of-credit"
  ]
 },
 {
  "id": "usance",
  "kr": "유산스",
  "en": "Usance",
  "abbr": "",
  "desc": "신용장 안의 지급 시점 구분이다. 어음 만기일에 이자를 더해 대금을 지급한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "at-sight",
   "letter-of-credit"
  ]
 },
 {
  "id": "bill-of-exchange",
  "kr": "환어음",
  "en": "Bill of Exchange",
  "abbr": "",
  "desc": "대금 지급을 약속하는 어음이다. 수출자가 환어음과 선적서류를 매입은행에 제시하면 은행이 어음을 매입(할인)해 대금을 미리 지급한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "documentary-collection",
   "negotiation",
   "letter-of-credit"
  ]
 },
 {
  "id": "negotiation",
  "kr": "네고",
  "en": "Negotiation",
  "abbr": "",
  "desc": "수출자 쪽 일이다. 수출자가 환어음과 선적서류를 매입은행에 제시하면 은행이 어음을 매입(할인)하고 대금을 먼저 지급한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "bill-of-exchange",
   "letter-of-credit"
  ]
 },
 {
  "id": "noted-item",
  "kr": "비망항목",
  "en": "Noted Item",
  "abbr": "",
  "desc": "참고용으로만 적어 두는 항목이다. 금액 집계에는 영향을 주지 않고, 나중에 실제 전표가 들어오면 연결해서 볼 수 있다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "open-item-management",
   "clearing",
   "line-item",
   "statistical-offsetting-entry",
   "free-offsetting-entry"
  ]
 },
 {
  "id": "residual-item",
  "kr": "잔여항목",
  "en": "Residual Item",
  "abbr": "",
  "desc": "반제할 때 금액이 다 맞지 않으면, 차액을 새 미결항목으로 남기는 방식이다. 예를 들어 100 중 70만 입금되면 70은 반제되고 30이 잔여항목으로 남는다.",
  "area": "gl",
  "items": [
   "gl-clear-prep"
  ],
  "terms": [
   "clearing",
   "partial-payment",
   "open-item-management"
  ],
  "menus": [
   "F.13"
  ]
 },
 {
  "id": "down-payment",
  "kr": "선금",
  "en": "Down Payment",
  "abbr": "",
  "desc": "물건·서비스를 받기 전에 미리 주는 돈이다. SAP에서는 특수G/L로 따로 관리해서 일반 외상잔액과 섞이지 않게 한다.",
  "area": "ap",
  "items": [],
  "terms": [
   "down-payment-request",
   "special-gl-indicator",
   "special-gl-account"
  ]
 },
 {
  "id": "down-payment-request",
  "kr": "선금요청",
  "en": "Down Payment Request",
  "abbr": "",
  "desc": "선금을 달라고 요청하는 문서다. 실제 돈이 오가기 전 단계라 비망항목으로 관리되며, 입금이 되면 본 선금으로 연결된다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "down-payment",
   "noted-item"
  ]
 },
 {
  "id": "payment-method",
  "kr": "지급방법",
  "en": "Payment Method",
  "abbr": "",
  "desc": "대금을 어떤 수단으로 치를지 정하는 코드다. 계좌이체·수표·어음 등이 있으며, 국가별·회사코드별로 따로 설정한다. 자동지급 실행의 기준이 된다.",
  "area": "ap",
  "items": [
   "ap-paymethod-country",
   "ap-paymethod-ccode",
   "ap-bank-determ"
  ],
  "terms": [
   "automatic-payment",
   "house-bank",
   "payment-block"
  ],
  "menus": [
   "F110",
   "FBZP"
  ]
 },
 {
  "id": "payment-block",
  "kr": "지급보류",
  "en": "Payment Block",
  "abbr": "",
  "desc": "지급을 잠시 막아 두는 장치다. 송장에 이의가 있거나 확인이 필요할 때 보류 사유를 걸어 두면, 자동지급 대상에서 제외된다.",
  "area": "ap",
  "items": [
   "ap-payblock"
  ],
  "terms": [
   "payment-method",
   "automatic-payment"
  ]
 },
 {
  "id": "payment-advice",
  "kr": "지급통지서",
  "en": "Payment Advice",
  "abbr": "",
  "desc": "돈을 보낼 때 '이 돈은 어떤 송장들에 대한 지급이다'라고 알려주는 명세서다. 받는 쪽에서 반제할 때 대조 기준으로 쓴다.",
  "area": "bank",
  "items": [
   "ap-bank-determ",
   "ap-paymethod-ccode"
  ],
  "terms": [
   "payment-method",
   "clearing"
  ],
  "menus": [
   "F110",
   "FBZP"
  ]
 },
 {
  "id": "foreign-currency-valuation",
  "kr": "외화평가",
  "en": "Foreign Currency Valuation",
  "abbr": "",
  "desc": "월말에 외화로 된 채권·채무를 마감 환율로 다시 평가하는 작업이다. 환율 차이만큼 평가손익이 생기며, 다음 달 초에 자동으로 역분개된다.",
  "area": "close",
  "items": [
   "close-fxval",
   "gl-fx-diff-acct"
  ],
  "terms": [
   "document-currency",
   "local-currency",
   "reversal"
  ],
  "menus": [
   "FAGL_FCV"
  ]
 },
 {
  "id": "local-currency",
  "kr": "현지통화",
  "en": "Local Currency",
  "abbr": "",
  "desc": "회사코드가 쓰는 자국 통화다. 전표통화가 달러여도 회사코드 통화가 원화면, 원화 금액이 함께 계산되어 장부에 남는다.",
  "area": "gl",
  "items": [
   "gl-global-param"
  ],
  "terms": [
   "document-currency",
   "foreign-currency-valuation",
   "company-code"
  ]
 },
 {
  "id": "group-currency",
  "kr": "그룹통화",
  "en": "Group Currency",
  "abbr": "",
  "desc": "전표통화·현지통화와 함께 쓰이는 세 번째 통화다. 그룹(연결) 보고용으로, 전표 입력 때 그룹통화 금액을 별도로 관리한다. GUI와 Fiori 전표입력 앱의 변경 동작이 달라 헷갈리기 쉬운 지점이다.",
  "area": "gl",
  "items": [
   "gl-global-param"
  ],
  "terms": [
   "document-currency",
   "local-currency"
  ]
 },
 {
  "id": "reversal",
  "kr": "역분개",
  "en": "Reversal",
  "abbr": "",
  "desc": "이미 친 전표를 뒤집어서 없던 일로 만드는 것이다. 원전표를 삭제하는 게 아니라 반대 전표를 쳐서 상쇄하므로 감사 추적이 남는다.",
  "area": "gl",
  "items": [
   "gl-reversal-reason"
  ],
  "terms": [
   "document",
   "reason-code",
   "foreign-currency-valuation"
  ],
  "menus": [
   "FB08",
   "AB08",
   "AIST"
  ]
 },
 {
  "id": "sample-account",
  "kr": "샘플계정",
  "en": "Sample Account",
  "abbr": "",
  "desc": "자주 쓰는 계정의 입력 패턴을 미리 저장해 둔 틀이다. 새 계정을 만들 때 샘플계정을 참조하면 필드값을 자동으로 가져올 수 있다.",
  "area": "gl",
  "items": [
   "gl-acct-group"
  ],
  "terms": [
   "gl-account",
   "sample-document"
  ]
 },
 {
  "id": "sample-document",
  "kr": "샘플전표",
  "en": "Sample Document",
  "abbr": "",
  "desc": "자주 치는 전표의 양식을 저장해 둔 것이다. 실제 전기되지는 않고, 필요할 때 불러와 금액·날짜만 바꿔서 쓴다.",
  "area": "gl",
  "items": [
   "close-recurr"
  ],
  "terms": [
   "document",
   "recurring-entry",
   "sample-account"
  ],
  "menus": [
   "FBD1"
  ]
 },
 {
  "id": "recurring-entry",
  "kr": "정기전표",
  "en": "Recurring Entry",
  "abbr": "",
  "desc": "임대료처럼 매달 같은 내용으로 치는 전표를 미리 등록해 두는 기능이다. 실행일에 시스템이 자동으로 전표를 생성해준다.",
  "area": "close",
  "items": [
   "close-recurr"
  ],
  "terms": [
   "document",
   "sample-document"
  ],
  "menus": [
   "FBD1",
   "F.14"
  ]
 },
 {
  "id": "reference-document",
  "kr": "참조전표",
  "en": "Reference Document",
  "abbr": "",
  "desc": "새 전표를 칠 때 복사 원본으로 삼는 기존 전표다. 참조하면 계정·금액 패턴을 그대로 가져오면서 새 전표번호로 전기된다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document",
   "sample-document"
  ]
 },
 {
  "id": "sub-ledger",
  "kr": "보조원장",
  "en": "Sub-ledger",
  "abbr": "",
  "desc": "고객·공급처·자산처럼 낱개 단위로 자세히 관리하는 보조 장부다. 보조원장의 합계는 조정계정을 통해 총계정원장에 자동 반영된다.",
  "area": "aa",
  "items": [
   "ap-recon",
   "ar-recon",
   "aa-acctdet"
  ],
  "terms": [
   "reconciliation-account",
   "general-ledger",
   "account-type",
   "business-partner"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "organizational-structure",
  "kr": "조직구조",
  "en": "Organizational Structure",
  "abbr": "",
  "desc": "회사·회사코드·사업영역 같은 SAP 조직 단위들의 계층 관계다. 전표가 어느 단위로 끊어지고 집계되는지가 조직구조에서 정해진다.",
  "area": "org",
  "items": [
   "org-company",
   "org-company-code",
   "org-business-area"
  ],
  "terms": [
   "company",
   "company-code",
   "business-area"
  ]
 },
 {
  "id": "cash-discount",
  "kr": "현금할인",
  "en": "Cash Discount",
  "abbr": "",
  "desc": "빨리 갚으면 깎아주는 할인이다. 지급조건에 할인율과 할인 기간을 넣어 두면, 자동지급이나 수동 지급 때 할인액을 자동 계산해준다.",
  "area": "ar",
  "items": [
   "ar-cashdisc",
   "ap-payterms"
  ],
  "terms": [
   "payment-terms",
   "automatic-payment"
  ]
 },
 {
  "id": "partial-payment",
  "kr": "부분지급",
  "en": "Partial Payment",
  "abbr": "",
  "desc": "미결항목 금액의 일부만 먼저 지급하는 것이다. 원래 항목은 미결로 남고 지급액만큼 별도 항목이 생긴다. 잔여항목 방식과 달리 원 항목을 쪼개지 않는다.",
  "area": "bank",
  "items": [
   "ar-overunder",
   "ar-cashdisc"
  ],
  "terms": [
   "clearing",
   "residual-item",
   "open-item-management"
  ]
 },
 {
  "id": "gl-account",
  "kr": "G/L계정",
  "en": "G/L Account",
  "abbr": "",
  "desc": "계정과목표 안에 실제로 전표가 쳐지는 낱개의 계정이다. 계정그룹이 이 계정의 입력 화면 모양을 정하고, 조정계정으로 지정되면 직접 전기를 막는다.",
  "area": "gl",
  "items": [
   "gl-acct-group",
   "gl-coa",
   "gl-coa-assign"
  ],
  "terms": [
   "chart-of-accounts",
   "account-group",
   "reconciliation-account",
   "field-status"
  ],
  "menus": [
   "FS00",
   "F-04",
   "FS10N",
   "FAGLL03",
   "S_ALR_87012277"
  ]
 },
 {
  "id": "business-area",
  "kr": "사업영역",
  "en": "Business Area",
  "abbr": "",
  "desc": "회사코드 안에서 사업 부문별로 재무제표를 나눠 보고 싶을 때 쓰는 조직 단위다. 전표 개별항목에 사업영역을 찍어 두면 부문별 손익을 뽑을 수 있다.",
  "area": "org",
  "items": [
   "org-business-area"
  ],
  "terms": [
   "organizational-structure",
   "company-code",
   "document-splitting"
  ]
 },
 {
  "id": "functional-area",
  "kr": "기능영역",
  "en": "Functional Area",
  "abbr": "",
  "desc": "비용을 기능별(제조·판매·관리)로 나눠 표시하기 위한 구분자다. 원가요소를 기능영역에 연결해 두면 손익계산서를 기능별로 그릴 수 있다.",
  "area": "org",
  "items": [
   "org-functional-area"
  ],
  "terms": [
   "cost-element",
   "organizational-structure"
  ]
 },
 {
  "id": "controlling-area",
  "kr": "관리회계영역",
  "en": "Controlling Area",
  "abbr": "CO Area",
  "desc": "관리회계(CO)의 최상위 조직 단위다. 여러 회사코드를 하나의 관리회계영역에 묶어야 회사 간 원가 배부와 내부 정산이 가능하다.",
  "area": "co",
  "items": [
   "co-area",
   "co-ccassign"
  ],
  "terms": [
   "company-code",
   "cost-center",
   "profit-center",
   "organizational-structure"
  ]
 },
 {
  "id": "credit-control-area",
  "kr": "신용관리영역",
  "en": "Credit Control Area",
  "abbr": "",
  "desc": "고객 신용한도를 관리하는 조직 단위다. 여러 회사코드를 묶어 한 고객의 총 여신을 한눈에 보고 한도를 통제한다.",
  "area": "org",
  "items": [
   "org-credit-area",
   "ar-credit"
  ],
  "terms": [
   "credit-management",
   "company-code",
   "business-partner"
  ]
 },
 {
  "id": "funds-management-area",
  "kr": "자금관리영역",
  "en": "Funds Management Area",
  "abbr": "FM Area",
  "desc": "예산과 자금 집행을 통제하는 조직 단위다. 회사코드를 자금관리영역에 연결하면 부서별 예산 대비 집행 현황을 관리할 수 있다.",
  "area": "org",
  "items": [
   "org-fm-area",
   "org-fm-ccode"
  ],
  "terms": [
   "company-code",
   "organizational-structure"
  ]
 },
 {
  "id": "fiscal-year-variant",
  "kr": "회계연도변형",
  "en": "Fiscal Year Variant",
  "abbr": "FYV",
  "desc": "회계연도를 몇 개 기간으로 나눌지, 월과 기간이 어떻게 대응되는지 정한 달력 틀이다. 회사코드는 반드시 하나의 회계연도변형에 연결되어야 한다.",
  "area": "gl",
  "items": [
   "gl-fiscal-year",
   "gl-fiscal-assign"
  ],
  "terms": [
   "posting-period",
   "company-code"
  ]
 },
 {
  "id": "ledger-group",
  "kr": "원장그룹",
  "en": "Ledger Group",
  "abbr": "",
  "desc": "여러 원장을 묶어 한 번에 전표 치는 단위다. 회계기준별로 원장을 나눴을 때, 이 그룹에 전기하면 속한 원장들에 동시에 반영된다.",
  "area": "gl",
  "items": [
   "gl-ledger-group",
   "gl-acct-principle"
  ],
  "terms": [
   "ledger",
   "universal-journal"
  ]
 },
 {
  "id": "document-splitting",
  "kr": "전표분할",
  "en": "Document Splitting",
  "abbr": "",
  "desc": "전표 한 장을 세그먼트(사업영역 등)별로 자동 쪼개서 균형을 맞추는 기능이다. 덕분에 사업영역별 재무제표가 전표 단에서부터 맞아떨어진다.",
  "area": "gl",
  "items": [
   "gl-docsplit"
  ],
  "terms": [
   "document",
   "business-area",
   "line-item"
  ]
 },
 {
  "id": "segment",
  "kr": "세그먼트",
  "en": "Segment",
  "abbr": "",
  "desc": "영업부분의 손익을 구하는 사업 단위다. 회사를 사업 부문·지역 등으로 나눈 조직 단위로, 전표분할로 전표를 세그먼트별로 쪼개면 세그먼트별 재무제표를 뽑을 수 있다. PA세그먼트(수익성 세그먼트)와는 다른 개념이다.",
  "area": "org",
  "items": [
   "gl-docsplit"
  ],
  "terms": [
   "document-splitting",
   "business-area",
   "profit-center",
   "segment-distribution"
  ]
 },
 {
  "id": "common-profit-center",
  "kr": "공통 손익센터",
  "en": "Common Profit Center",
  "abbr": "",
  "desc": "직접 귀속이 안 되는 BS 항목이 모이는 손익센터다. 본사 현금·공통 차입금처럼 어느 부문 것인지 정할 수 없는 항목이 여기에 남는다. 기말에 배분 기준(매출액·인원수·자산 비율)으로 실제 손익센터에 나눈다. 더미 손익센터라고도 부른다.",
  "area": "gl",
  "items": [],
  "terms": [
   "profit-center",
   "segment",
   "segment-distribution"
  ]
 },
 {
  "id": "segment-distribution",
  "kr": "세그먼트 배분",
  "en": "Segment Distribution",
  "abbr": "",
  "desc": "공통 세그먼트에 남은 BS 잔액을 배분 기준으로 영업부문에 나누는 일이다. ECC New GL은 FAGLGA31(손익센터 배분)·FAGLGA32(세그먼트 배분), S/4HANA는 Universal Allocation 손익센터 컨텍스트에서 BS 계정(유형 X)을 배분할 수 있다. CO 배분(KSV1/KSU1)이나 PCA 배분 4KE5로는 BS 계정을 못 나눈다. 원가요소만 나누기 때문이다.",
  "area": "gl",
  "items": [],
  "terms": [
   "common-profit-center",
   "segment",
   "profit-center",
   "balance-sheet-adjustment"
  ]
 },
 {
  "id": "balance-sheet-adjustment",
  "kr": "대차대조표 조정",
  "en": "Balance Sheet Adjustment",
  "abbr": "",
  "desc": "고전 PCA 루트에서 BS 잔액을 손익센터로 옮기는 절차다. 3KEH로 BS 계정을 PCA 대상으로 추가하고 F.5D로 계산, 1KEK로 이체, F.5E로 전기한 뒤 배분 사이클을 돌린다.",
  "area": "gl",
  "items": [],
  "terms": [
   "common-profit-center",
   "segment-distribution",
   "profit-center"
  ]
 },
 {
  "id": "pa-segment",
  "kr": "PA세그먼트",
  "en": "Profitability Segment",
  "abbr": "",
  "desc": "수익성 분석(CO-PA)에서 PA특성치를 받는 단위다. 고객·제품 같은 특성값의 조합으로 시장을 나누고, 원가와 수익이 이 단위에 귀속된다. FI의 조직 세그먼트와는 다른 개념이다.",
  "area": "co",
  "items": [],
  "terms": [
   "segment",
   "profit-center"
  ]
 },
 {
  "id": "tolerance-group",
  "kr": "허용오차그룹",
  "en": "Tolerance Group",
  "abbr": "",
  "desc": "전표 입력 담당자별로 허용되는 차액 한도를 묶은 그룹이다. 한도를 넘는 전표는 경고나 에러로 전기가 막힌다. 승인 워크플로우는 별개 기능이다.",
  "area": "gl",
  "items": [
   "gl-tolerance"
  ],
  "terms": [
   "document",
   "cash-discount"
  ]
 },
 {
  "id": "dunning",
  "kr": "독촉",
  "en": "Dunning",
  "abbr": "",
  "desc": "외상값을 안 갚는 고객에게 단계별로 독촉장을 보내는 기능이다. 독촉 절차에 따라 독촉장을 몇 차까지 보낼지, 이자는 어떻게 붙일지가 정해진다.",
  "area": "ar",
  "items": [
   "ar-dunning"
  ],
  "terms": [
   "business-partner",
   "payment-terms",
   "open-item-management"
  ]
 },
 {
  "id": "house-bank",
  "kr": "하우스뱅크",
  "en": "House Bank",
  "abbr": "",
  "desc": "회사가 실제로 거래하는 은행을 SAP 안에 등록한 것이다. 회사코드별로 하우스뱅크와 계좌를 연결해 두면 자동지급이 이 계좌에서 나간다. 은행계좌마다 G/L 계정을 따로 둘 수도 있고, G/L 계정 하나로 여러 계좌를 묶어 관리하는 N:1 방식도 쓴다. 계좌 단위 잔액 추적이 필요하면 분리하고, 아니면 묶는 식으로 설계한다.",
  "area": "ap",
  "items": [
   "ap-housebank",
   "ap-bank-determ"
  ],
  "terms": [
   "bank-master",
   "payment-method",
   "automatic-payment"
  ],
  "menus": [
   "F110",
   "FBZP"
  ]
 },
 {
  "id": "bank-master",
  "kr": "은행마스터",
  "en": "Bank Master",
  "abbr": "",
  "desc": "은행 코드·지점·주소 같은 은행 기본 정보를 등록한 마스터다. 하우스뱅크나 거래처 은행계좌를 만들 때 이 마스터를 참조한다.",
  "area": "bank",
  "items": [
   "bank-master",
   "bank-glstruct"
  ],
  "terms": [
   "house-bank",
   "business-partner"
  ],
  "menus": [
   "FI01",
   "FI12",
   "FI04"
  ]
 },
 {
  "id": "payment-terms",
  "kr": "지급조건",
  "en": "Payment Terms",
  "abbr": "",
  "desc": "언제까지 갚으면 되고, 일찍 갚으면 얼마나 깎아주는지 정한 조건 코드다. 송장에 지급조건이 들어가면 만기일과 현금할인이 자동 계산된다.",
  "area": "ap",
  "items": [
   "ap-payterms",
   "ar-cashdisc"
  ],
  "terms": [
   "cash-discount",
   "dunning",
   "document"
  ]
 },
 {
  "id": "automatic-payment",
  "kr": "자동지급",
  "en": "Automatic Payment Program",
  "abbr": "F110",
  "desc": "만기가 된 미결항목을 모아서 한 번에 지급 실행하는 배치 프로그램이다. 지급방법·하우스뱅크·지급보류를 보고 지급 파일을 만들어 은행에 보낸다.",
  "area": "ap",
  "items": [
   "ap-paymethod-ccode",
   "ap-bank-determ",
   "ap-payblock"
  ],
  "terms": [
   "payment-method",
   "house-bank",
   "payment-block",
   "clearing"
  ],
  "menus": [
   "F110",
   "FBZP"
  ]
 },
 {
  "id": "number-range",
  "kr": "번호범위",
  "en": "Number Range",
  "abbr": "",
  "desc": "전표번호·거래처번호처럼 시스템이 자동으로 매기는 번호의 구간 정의다. 전표유형별, 계정그룹별로 번호 구간을 나눠 관리한다.",
  "area": "ap",
  "items": [
   "gl-doc-number",
   "ap-vendor-num",
   "ar-cust-num",
   "aa-numrange",
   "ap-bp-num"
  ],
  "terms": [
   "document-number",
   "document-type",
   "business-partner"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "obyc",
  "kr": "자동계정결정",
  "en": "Automatic Account Determination",
  "abbr": "OBYC",
  "desc": "자재 입고·출고 같은 물류 거래가 일어날 때, 어떤 G/L계정에 전기할지를 거래키별로 자동 찾아주는 설정이다. MM과 FI를 잇는 핵심 연결고리다.",
  "area": "xmod",
  "items": [
   "xmod-obyc",
   "xmod-griradj"
  ],
  "terms": [
   "gr-ir",
   "material-ledger",
   "gl-account"
  ],
  "menus": [
   "F-04",
   "FBRA",
   "F-30",
   "F-51",
   "F.13"
  ]
 },
 {
  "id": "vkoa",
  "kr": "수익계정결정",
  "en": "Revenue Account Determination",
  "abbr": "VKOA",
  "desc": "판매 청구가 일어날 때 매출을 어떤 G/L계정에 잡을지 정하는 설정이다. 판매조직·조건유형 같은 SD 정보와 FI 수익계정을 연결한다.",
  "area": "xmod",
  "items": [
   "xmod-vkoa",
   "xmod-copamap"
  ],
  "terms": [
   "obyc",
   "gl-account"
  ]
 },
 {
  "id": "cvi",
  "kr": "고객·공급처 통합",
  "en": "Customer/Vendor Integration",
  "abbr": "CVI",
  "desc": "S/4HANA에서 고객과 공급처 마스터를 비즈니스 파트너(BP)로 통합 관리하는 구조다. BP를 만들면 고객·공급처 역할이 자동으로 연결된다.",
  "area": "ap",
  "items": [
   "ap-cvi"
  ],
  "terms": [
   "business-partner",
   "sub-ledger"
  ],
  "menus": [
   "ABAON",
   "F-92"
  ]
 },
 {
  "id": "business-partner",
  "kr": "비즈니스 파트너",
  "en": "Business Partner",
  "abbr": "BP",
  "desc": "S/4HANA에서 거래처를 통합 관리하는 마스터 개념이다. 고객·공급처가 따로 놀던 과거와 달리, 하나의 BP에 여러 역할을 부여해 함께 관리한다.",
  "area": "ap",
  "items": [
   "ap-bp-role",
   "ap-bp-num",
   "ap-cvi",
   "ap-vendor-group",
   "ar-cust-group"
  ],
  "terms": [
   "cvi",
   "sub-ledger",
   "account-type",
   "number-range",
   "branch-account",
   "head-office-account"
  ],
  "menus": [
   "FD01",
   "FD05",
   "XD01",
   "XD05",
   "S_ALR_87012179"
  ]
 },
 {
  "id": "universal-journal",
  "kr": "유니버설 저널",
  "en": "Universal Journal",
  "abbr": "ACDOCA",
  "desc": "S/4HANA의 단일 회계 장부 테이블이다. FI·CO 전표가 모두 여기에 한 줄로 쌓여서, 재무와 관리회계가 같은 숫자를 보게 된다. 과거의 총계정·보조계정 분리 구조를 대체한다.",
  "area": "gl",
  "items": [
   "gl-ledger"
  ],
  "terms": [
   "ledger",
   "general-ledger",
   "document",
   "cost-element"
  ],
  "menus": [
   "FAGLB03",
   "FAGLL03",
   "FBL3N",
   "S_ALR_87012282",
   "FAGL_FCV"
  ]
 },
 {
  "id": "material-ledger",
  "kr": "자재원장",
  "en": "Material Ledger",
  "abbr": "ML",
  "desc": "자재의 수량·금액을 다통화로 관리하는 원장이다. S/4HANA에서는 사실상 필수이며, 실제원가 계산과 다통화 평가의 기준이 된다.",
  "area": "xmod",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "obyc",
   "gr-ir",
   "sub-ledger"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "gr-ir",
  "kr": "GR/IR",
  "en": "GR/IR Clearing",
  "abbr": "",
  "desc": "입고(GR)와 송장(IR)의 시차 때문에 생기는 중간계정이다. 입고는 됐는데 송장이 안 온 경우(GNB)와 송장은 왔는데 입고가 안 된 경우(BNG) 모두 GR/IR에 쌓인다. 입고와 송장이 모두 들어오면 반제되어 잔액이 0이 된다. 월말에 미결 잔액을 꼭 확인해야 한다.",
  "area": "xmod",
  "items": [
   "xmod-griradj"
  ],
  "terms": [
   "clearing-account",
   "open-item-management",
   "obyc"
  ],
  "menus": [
   "MB5S",
   "F.19",
   "MR11",
   "F-04",
   "FBRA"
  ]
 },
 {
  "id": "depreciation-area",
  "kr": "감가상각영역",
  "en": "Depreciation Area",
  "abbr": "",
  "desc": "하나의 자산에 대해 목적별(회계용·세무용 등)로 감가상각을 따로 계산하는 영역이다. 영역마다 감가상각키와 내용연수를 다르게 둘 수 있다. 영역을 새로 추가할 때는 같은 회계원칙·원장그룹, 실제 전기 영역 여부, 원장 전기 유형, 통화·상각조건 일치를 먼저 맞추어야 하고, 대량 자산의 영역 확장은 백그라운드로 오래 걸릴 수 있다.",
  "area": "aa",
  "items": [
   "aa-deparea"
  ],
  "terms": [
   "depreciation-key",
   "chart-of-depreciation",
   "asset-class"
  ],
  "menus": [
   "AFAB"
  ]
 },
 {
  "id": "depreciation-key",
  "kr": "감가상각키",
  "en": "Depreciation Key",
  "abbr": "",
  "desc": "감가상각을 어떤 방법(정액·정률 등)으로, 몇 년에 걸쳐 할지 정한 코드다. 감가상각영역마다 키를 지정해 계산 방식을 정한다.",
  "area": "aa",
  "items": [
   "aa-depkey"
  ],
  "terms": [
   "depreciation-area",
   "asset-class"
  ],
  "menus": [
   "AFAB"
  ]
 },
 {
  "id": "asset-class",
  "kr": "자산클래스",
  "en": "Asset Class",
  "abbr": "",
  "desc": "비슷한 자산들을 묶는 분류 틀이다. 자산클래스가 정해지면 번호범위와 전기될 G/L계정(계정결정)이 자동으로 따라온다.",
  "area": "aa",
  "items": [
   "aa-class",
   "aa-acctdet",
   "aa-numrange"
  ],
  "terms": [
   "chart-of-depreciation",
   "depreciation-area",
   "gl-account",
   "number-range"
  ],
  "menus": [
   "AS01",
   "AS05",
   "AW01N",
   "F-90",
   "AB08"
  ]
 },
 {
  "id": "chart-of-depreciation",
  "kr": "감가상각표",
  "en": "Chart of Depreciation",
  "abbr": "",
  "desc": "감가상각영역들의 묶음 정의다. 회사코드는 하나의 감가상각표에 연결되며, 보통 국가별 회계·세무 요구에 맞춰 만든다.",
  "area": "aa",
  "items": [
   "aa-depchart",
   "aa-depchart-assign"
  ],
  "terms": [
   "depreciation-area",
   "asset-class",
   "company-code"
  ],
  "menus": [
   "AFAB"
  ]
 },
 {
  "id": "tax-code",
  "kr": "세금코드",
  "en": "Tax Code",
  "abbr": "",
  "desc": "전표에 붙는 부가세 유형 코드다. 세금코드가 정해지면 세율과 전기될 세금계정이 자동으로 결정된다. 과세·영세·비과세를 코드로 구분한다.",
  "area": "tax",
  "items": [
   "tax-code",
   "tax-account",
   "tax-procedure",
   "tax-nontax"
  ],
  "terms": [
   "gl-account",
   "document"
  ]
 },
 {
  "id": "withholding-tax",
  "kr": "원천세",
  "en": "Withholding Tax",
  "abbr": "",
  "desc": "대금을 줄 때 세금을 미리 떼고 내는 제도다. SAP에서는 원천세 유형·코드를 설정해 지급 실행 시점에 세액을 자동 계산하고 별도 계정에 전기한다.",
  "area": "tax",
  "items": [
   "wth-type",
   "wth-account",
   "wth-section"
  ],
  "terms": [
   "automatic-payment",
   "tax-code"
  ]
 },
 {
  "id": "cost-center",
  "kr": "코스트센터",
  "en": "Cost Center",
  "abbr": "",
  "desc": "비용이 어디서 발생했는지 모으는 관리 단위다. 부서·팀별로 코스트센터를 만들고 표준계층으로 묶어, 부서별 실적을 집계한다.",
  "area": "co",
  "items": [
   "co-ccenter"
  ],
  "terms": [
   "controlling-area",
   "cost-element",
   "internal-order",
   "account-assignment"
  ],
  "menus": [
   "KSII",
   "KS01",
   "KS13",
   "KSB1",
   "S_ALR_87013611"
  ]
 },
 {
  "id": "cost-element",
  "kr": "원가요소",
  "en": "Cost Element",
  "abbr": "",
  "desc": "CO에서 비용의 성격을 구분하는 코드다. 1차 원가요소는 G/L계정과 1:1로 연결되어, FI 전표가 CO로 넘어올 때 이 코드가 함께 간다.",
  "area": "co",
  "items": [
   "co-celem"
  ],
  "terms": [
   "gl-account",
   "cost-center",
   "universal-journal",
   "statistical-cost-element"
  ],
  "menus": [
   "KA23",
   "KAH1",
   "F-04"
  ]
 },
 {
  "id": "statistical-cost-element",
  "kr": "통계 원가요소",
  "en": "Statistical Cost Element",
  "abbr": "",
  "desc": "대차대조표 계정(고정자산·자재)에 거는 통계용 원가요소다. FI 전표는 정상으로 쳐지고 CO 쪽에는 통계값으로만 넘어간다. 설비 취득 때 투자오더·WBS 요소에 예산을 걸어 예산 대비 실적을 보는 용도다. ECC에서는 원가요소 범주 90으로 따로 만들었고, S/4HANA PCE부터는 FS00 '계정지정기록' 체크박스로 바뀌었으며, Public 2208부터 범주 90 신규 생성이 막혔다. 이미 있는 90번 계정은 그대로 쓸 수 있다.",
  "area": "co",
  "items": [],
  "terms": [
   "cost-element",
   "bs-account-assignment"
  ]
 },
 {
  "id": "bs-account-assignment",
  "kr": "BS 계정지정",
  "en": "Balance Sheet Account Assignment",
  "abbr": "",
  "desc": "S/4HANA Universal Journal에서 시스템이 정해진 프로세스에서 BS 전표 라인에 CO 계정지정을 자동으로 붙이는 일이다. 수기로는 붙일 수 없다. EBRR(미청구수익·이연수익·선수금)·평가 프로젝트 재고·고객 프로젝트 선수금·이벤트 기반 생산 WIP이 대상이다. 붙은 계정지정은 배부·정산 대상이 아니다(ACDOCA-OBJNR이 안 채워짐). BS 계정은 프로세스 끝에서 계정지정 잔액이 0이 되어야 한다(\"Balance sheet accounts do not forget\").",
  "area": "co",
  "items": [],
  "terms": [
   "statistical-cost-element",
   "revenue-recognition",
   "wbs-element"
  ]
 },
 {
  "id": "confirmation",
  "kr": "실적 확정",
  "en": "Confirmation",
  "abbr": "",
  "desc": "생산오더 공정(Operation)의 작업 완료를 확정하는 일이다. 확정하면 그 공정의 활동량이 원가로 바뀌고, 백플러시로 자재가 소급 출고된다. CO11N으로 입력하고, 잘못 입력한 확정은 CO13으로 취소한다.",
  "area": "co",
  "items": [],
  "terms": [
   "milestone-confirmation"
  ]
 },
 {
  "id": "milestone-confirmation",
  "kr": "마일스톤 컨펌",
  "en": "Milestone Confirmation",
  "abbr": "",
  "desc": "실적 확정의 한 방식이다. 여러 공정 중 일부를 마일스톤으로 정해 두면, 그 마일스톤 공정만 확정해도 앞의 공정들이 같은 수량으로 자동 확정된다. 마일스톤은 공정의 제어키에 표시한다. 여러 개면 순서대로 확정해야 한다. 컨펌이 늦으면 원가·재고가 결산에 안 잡힌다.",
  "area": "co",
  "items": [],
  "terms": [
   "confirmation"
  ]
 },
 {
  "id": "internal-order",
  "kr": "내부오더",
  "en": "Internal Order",
  "abbr": "",
  "desc": "특정 프로젝트·행사처럼 한시적인 비용을 따로 모아보는 관리 단위다. 실제 발생한 비용을 오더에 모았다가 나중에 정산으로 배분한다.",
  "area": "co",
  "items": [
   "co-order",
   "co-settle",
   "co-order-budget"
  ],
  "terms": [
   "cost-center",
   "settlement",
   "account-assignment"
  ],
  "menus": [
   "KL13",
   "KKS1"
  ]
 },
 {
  "id": "profit-center",
  "kr": "손익센터",
  "en": "Profit Center",
  "abbr": "",
  "desc": "수익과 비용을 함께 모아 손익을 내는 관리 단위다. 사업부·제품군별로 손익센터를 두면 부문별 손익계산서를 뽑을 수 있다.",
  "area": "co",
  "items": [
   "co-prctr"
  ],
  "terms": [
   "controlling-area",
   "cost-center",
   "document-splitting",
   "common-profit-center"
  ]
 },
 {
  "id": "activity-type",
  "kr": "활동유형",
  "en": "Activity Type",
  "abbr": "",
  "desc": "코스트센터가 제공하는 활동(예: 기계시간, 작업시간)의 단위다. 활동단가를 정해 두면 실제 활동량만큼 비용을 배부할 수 있다.",
  "area": "co",
  "items": [
   "co-acttype"
  ],
  "terms": [
   "cost-center",
   "cost-element"
  ]
 },
 {
  "id": "settlement",
  "kr": "정산",
  "en": "Settlement",
  "abbr": "",
  "desc": "내부오더 등에 모인 비용을 최종 귀속처(코스트센터·자산 등)로 배분하는 작업이다. 정산 프로파일에 배분 규칙과 받는 쪽을 미리 정해 둔다.",
  "area": "co",
  "items": [
   "co-settle",
   "aa-settlement",
   "co-auc-settle"
  ],
  "terms": [
   "internal-order",
   "cost-center",
   "account-assignment"
  ],
  "menus": [
   "AIBU",
   "AIST",
   "KKS1",
   "AIAB"
  ]
 },
 {
  "id": "operating-concern",
  "kr": "경영단위",
  "en": "Operating Concern",
  "abbr": "",
  "desc": "수익성 분석(CO-PA)의 최상위 구조다. SAP 표준 번역으로는 영업관리영역이라고도 한다. 어떤 특성(제품·고객·지역)과 값필드(매출·원가)로 수익성을 볼지 여기서 정의한다. 하나의 경영단위에 여러 관리회계영역을 묶어 회사코드 간 합산 분석을 하고, 하나의 관리회계영역이 여러 회사코드를 품는 경우 경영단위는 하나만 쓸 수 있다.",
  "area": "co",
  "items": [
   "co-opcon"
  ],
  "terms": [
   "profitability-analysis",
   "profit-center",
   "controlling-area"
  ]
 },
 {
  "id": "profitability-analysis",
  "kr": "수익성분석",
  "en": "Profitability Analysis",
  "abbr": "CO-PA",
  "desc": "제품·고객·지역별로 '어디서 돈을 벌었는지'를 분석하는 CO 모듈이다. S/4HANA에서는 마진 분석 방식으로 SD 청구 데이터가 실시간 넘어온다.",
  "area": "xmod",
  "items": [
   "xmod-copamap"
  ],
  "terms": [
   "operating-concern",
   "profit-center",
   "vkoa",
   "imputed-interest",
   "cost-of-capital"
  ],
  "menus": [
   "KE24"
  ]
 },
 {
  "id": "imputed-interest",
  "kr": "산정이자",
  "en": "Imputed Interest",
  "abbr": "",
  "desc": "자산에 묶인 자본 때문에 잃게 되는 이자 이익이다. FI-AA 산정이자는 고정자산 갈래로, 감가상각처럼 계산해 이자용 계정에 전기하고 코스트센터에도 귀속할 수 있다. FI-AR 산정이자는 연체 금액에 대해 계산하고 정보 제공용으로만 쓰이며 전표는 안 생긴다.",
  "area": "co",
  "items": [],
  "terms": [
   "cost-of-capital",
   "profitability-analysis"
  ]
 },
 {
  "id": "cost-of-capital",
  "kr": "자본비용",
  "en": "Cost of Capital",
  "abbr": "",
  "desc": "자본을 쓰는 데 드는 비용이다. 사업부가 재고를 많이 쌓아두면 그만큼 자본이 묶이는데, 그 비용(기회비용)을 사업부 손익에 매겨 재고를 줄이라는 신호를 준다. 실제 돈이 오가지 않는 관리회계 목적이다. 재고 전용으로 자동 계산하는 SAP 표준 기능은 확인되지 않았고, 실무에서는 재고 금액 × 이자율 × 보유 기간으로 구한 뒤 CO 배부 사이클·CO-PA 가치필드·반복분개로 사업부 손익에 매긴다.",
  "area": "co",
  "items": [],
  "terms": [
   "imputed-interest",
   "profitability-analysis"
  ]
 },
 {
  "id": "accrual-engine",
  "kr": "발생주의엔진",
  "en": "Accrual Engine",
  "abbr": "",
  "desc": "아직 송장이 안 왔지만 비용이 발생한 항목을 월말에 자동으로 계상해주는 기능이다. 다음 달에 실제 송장이 오면 역분개로 정리된다.",
  "area": "close",
  "items": [
   "close-accrual"
  ],
  "terms": [
   "reversal",
   "document"
  ],
  "menus": [
   "ACACTREE01"
  ]
 },
 {
  "id": "closing-cockpit",
  "kr": "결산콕핏",
  "en": "Financial Closing Cockpit",
  "abbr": "FCLOS",
  "desc": "월말·연말 결산 작업들을 한 화면에서 순서대로 실행·모니터링하는 도구다. 작업 간 의존성을 정해 두면 순서대로 자동 실행된다.",
  "area": "close",
  "items": [
   "close-cockpit"
  ],
  "terms": [
   "balance-carryforward",
   "foreign-currency-valuation",
   "automatic-payment"
  ]
 },
 {
  "id": "balance-carryforward",
  "kr": "잔액이월",
  "en": "Balance Carryforward",
  "abbr": "",
  "desc": "연도가 바뀌면 전년도 잔액을 새 연도로 넘기는 작업이다. G/L잔액·미결항목·자산 등 영역별로 이월 프로그램이 따로 있다.",
  "area": "close",
  "items": [
   "close-carryfwd",
   "aa-yearend"
  ],
  "terms": [
   "closing-cockpit",
   "fiscal-year-variant"
  ],
  "menus": [
   "FAGLGVTR",
   "AJRW"
  ]
 },
 {
  "id": "intercompany",
  "kr": "회사간거래",
  "en": "Intercompany Posting",
  "abbr": "",
  "desc": "같은 그룹 내 회사코드끼리 주고받는 거래다. 한쪽이 매출을 치면 다른 쪽에 매입이 생기며, 차액은 회사간 전기 계정으로 자동 맞춰진다.",
  "area": "xmod",
  "items": [
   "xmod-interco"
  ],
  "terms": [
   "company-code",
   "company",
   "clearing",
   "intercompany-price",
   "intercompany-loan",
   "cross-company-clearing-account"
  ]
 },
 {
  "id": "intercompany-price",
  "kr": "회사 간 가격",
  "en": "Intercompany Price (Transfer Price)",
  "abbr": "",
  "desc": "그룹 내 회사끼리 물건·서비스를 주고받을 때 매기는 가격. SD에서는 PI01(회사 간 가격) 조건으로 잡고, 회사 간 청구서(청구유형 IV)에서는 IV01이 PI01을 참조해 같은 값을 가져간다. MM 쪽은 구매정보레코드의 PPR0 조건이다. 손익센터회계(CO) 내부 가격(다중평가·이전가격)과는 다른 갈래다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "intercompany",
   "intercompany-elimination"
  ]
 },
 {
  "id": "global-template",
  "kr": "글로벌 템플릿",
  "en": "Global Template",
  "abbr": "",
  "desc": "전 법인이 같이 쓰는 설계 묶음이다. 업무 프로세스·설정(컨피그)·데이터 기준·통제·배포 자산(마이그레이션 규칙·테스트 시나리오·교육 자료·배포 체크리스트)이 들어간다. 범위는 세 층이다. 코어층은 전사 공통(그룹 계정체계·마스터 구조·O2C/P2P 뼈대·보고·그룹 결산), 국가층은 나라별 의무(세무·전자세금계산서·법정 보고·급여 인터페이스·문서번호·언어), 로컬층은 협의 가능 범위(창고 실무·현지 판매 방식·기존 리포트)다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "rollout",
   "roll-in",
   "chart-of-accounts"
  ]
 },
 {
  "id": "rollout",
  "kr": "롤아웃",
  "en": "Rollout",
  "abbr": "",
  "desc": "글로벌 템플릿을 각 법인·사이트에 웨이브(차수)별로 펼치는 일이다. SAP 공식 문서(B1.23 Rollout Strategy) 기준으로는 빅뱅과 단계적(모듈별·사업부별·지역별) 두 가지 방식이 있다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "global-template"
  ]
 },
 {
  "id": "roll-in",
  "kr": "롤인",
  "en": "Roll-in",
  "abbr": "",
  "desc": "글로벌 템플릿을 넓혀가는 세 가지 추진 모델 중 하나다. 작은 저위험 자회사에서 먼저 시작해 템플릿을 바깥으로 넓혀간다. 본사 먼저(중앙집중형), 전 시장 동시 설계(글로벌형)와 나란히 비교되는 모델 이름이다. SAP 공식 문서에서는 '템플릿 프로젝트 뒤 롤아웃 프로젝트'라는 표현을 쓰고, 롤인이라는 말은 현장 가이드에서 쓰는 모델 이름이다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "global-template",
   "rollout"
  ]
 },
 {
  "id": "validation",
  "kr": "유효성검사",
  "en": "Validation",
  "abbr": "",
  "desc": "전표가 전기되기 전에 '이런 조합은 안 된다'는 규칙을 검사하는 기능이다. 조건에 안 맞으면 전기를 막고 오류 메시지를 띄운다.",
  "area": "gl",
  "items": [
   "gl-validation"
  ],
  "terms": [
   "substitution",
   "document"
  ],
  "menus": [
   "GGB4"
  ]
 },
 {
  "id": "substitution",
  "kr": "대체",
  "en": "Substitution",
  "abbr": "",
  "desc": "전표 입력값을 조건에 따라 자동으로 바꿔치우는 기능이다. 예를 들어 특정 계정에 전기하면 코스트센터를 자동으로 채워준다. F110 자동지급으로 만든 지급전표의 참조 필드도 대체룰로 채울 수 있다. 다만 표준으로는 원전표의 참조·텍스트가 지급전표로 그대로 옮겨지지 않으니, 규칙으로 미리 정해 두는 자리다.",
  "area": "gl",
  "items": [
   "gl-substitution"
  ],
  "terms": [
   "validation",
   "document",
   "cost-center",
   "automatic-payment"
  ],
  "menus": [
   "F-30",
   "ABUMN",
   "GGB4"
  ]
 },
 {
  "id": "negative-posting",
  "kr": "음수전기",
  "en": "Negative Posting",
  "abbr": "",
  "desc": "금액을 마이너스로 직접 치는 전기 방식이다. 허용해 두면 차·대변을 뒤집지 않고도 음수 금액으로 조정 전표를 칠 수 있다.",
  "area": "gl",
  "items": [
   "gl-negative-posting"
  ],
  "terms": [
   "document",
   "posting-key",
   "reversal"
  ]
 },
 {
  "id": "credit-management",
  "kr": "신용관리",
  "en": "Credit Management",
  "abbr": "",
  "desc": "고객별로 신용한도를 정하고 여신을 통제하는 기능이다. 한도를 넘으면 주문·출하를 막거나 승인 절차를 태운다.",
  "area": "ar",
  "items": [
   "ar-credit",
   "org-credit-area"
  ],
  "terms": [
   "credit-control-area",
   "business-partner",
   "dunning"
  ],
  "menus": [
   "FD33",
   "F.31",
   "FDK43"
  ]
 },
 {
  "id": "dispute-management",
  "kr": "분쟁관리",
  "en": "Dispute Management",
  "abbr": "FSCM",
  "desc": "송장에 이의가 제기된 건을 별도 케이스로 관리하는 기능이다. 분쟁 케이스가 열리면 해당 미결항목은 독촉·지급 대상에서 제외된다.",
  "area": "ar",
  "items": [],
  "terms": [
   "credit-management",
   "dunning",
   "open-item-management"
  ]
 },
 {
  "id": "reason-code",
  "kr": "사유코드",
  "en": "Reason Code",
  "abbr": "",
  "desc": "지급차이가 왜 일어났는지 구분하는 코드다. 사유코드별로 차액이 어느 계정으로 가는지가 정해진다.",
  "area": "ar",
  "items": [
   "ar-reason",
   "ar-overunder",
   "gl-reversal-reason"
  ],
  "terms": [
   "reversal",
   "cash-discount"
  ]
 },
 {
  "id": "retained-earnings",
  "kr": "이익잉여금계정",
  "en": "Retained Earnings Account",
  "abbr": "",
  "desc": "손익계정들의 잔액을 연말에 모아 두는 계정이다. 결산 때 수익·비용 계정의 잔액이 이 계정으로 이월되면서 손익계정은 0이 된다.",
  "area": "gl",
  "items": [
   "gl-retained"
  ],
  "terms": [
   "gl-account",
   "balance-carryforward",
   "chart-of-accounts"
  ]
 },
 {
  "id": "fs-version",
  "kr": "재무제표버전",
  "en": "Financial Statement Version",
  "abbr": "FSV",
  "desc": "G/L계정들을 재무제표 양식에 맞게 트리 구조로 묶어 둔 버전이다. 같은 계정과목표라도 용도별로 다른 재무제표 모양을 만들 수 있다.",
  "area": "gl",
  "items": [
   "gl-fsver"
  ],
  "terms": [
   "chart-of-accounts",
   "gl-account",
   "general-ledger"
  ]
 },
 {
  "id": "material-master",
  "kr": "자재마스터",
  "en": "Material Master",
  "abbr": "",
  "desc": "회사가 사고팔고 만드는 모든 자재의 기준 정보를 모아둔 마스터. 자재번호 하나로 구매·재고·원가·회계가 같은 자재를 가리킨다. S/4HANA에서는 자재유형과 평가클래스로 회계 연결을 정한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "business-partner",
   "material-ledger"
  ]
 },
 {
  "id": "master-data-management",
  "kr": "마스터데이터 관리",
  "en": "Master Data Management",
  "abbr": "MDM",
  "desc": "계정·자재·거래처처럼 여러 업무에서 함께 쓰는 기준 정보를 하나로 모아 관리하는 활동. 기준 정보가 틀어지면 전표부터 결산까지 다 틀어지므로 처음 만들 때부터 표준을 정해 관리한다. SAP 제품으로는 SAP Master Data Governance(MDG)가 주력이고, 옛 SAP NetWeaver MDM은 20X0년 말 주류 유지보수가 끝나 구세대 제품이다. BTP 기반 MDG cloud edition도 단종 수순이라, 신규 설계는 S/4HANA 안의 MDG를 기준으로 본다.",
  "area": "org",
  "items": [],
  "terms": [
   "business-partner",
   "organizational-structure"
  ]
 },
 {
  "id": "bom",
  "kr": "BOM",
  "en": "Bill of Material",
  "abbr": "",
  "desc": "제품 하나를 만드는 데 들어가는 자재 목록과 수량을 정리한 설계도. MRP가 이 목록을 보고 자재를 발주하고, 표준원가도 이 목록을 기준으로 계산한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "material-master",
   "standard-cost-valuation"
  ],
  "menus": [
   "CS01"
  ]
 },
 {
  "id": "actual-costing",
  "kr": "실제원가계산",
  "en": "Actual Costing",
  "abbr": "",
  "desc": "표준원가로 미리 잡아둔 원가와 실제로 든 비용의 차이를 계산해 자재와 제품의 진짜 원가를 다시 매기는 결산 절차. 자재원장(ML)과 함께 돌리며 재고와 매출원가를 실제에 가깝게 고친다.",
  "area": "co",
  "items": [
   "xmod-ml",
   "co-ml"
  ],
  "terms": [
   "material-ledger",
   "standard-cost-valuation",
   "price-variance"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "actual-activity-price-calculation",
  "kr": "실제작업단가계산",
  "en": "Actual Activity Price Calculation",
  "abbr": "",
  "desc": "계획할 때 정해둔 작업 단가가 아니라, 결산 시점에 모인 실제 비용으로 작업 단가를 다시 계산하는 절차. 이렇게 구한 실제 단가로 생산오더 원가를 확정한다.",
  "area": "co",
  "items": [
   "co-acttype",
   "co-ml"
  ],
  "terms": [
   "activity-type",
   "cost-center",
   "actual-costing"
  ]
 },
 {
  "id": "actual-cost-splitting",
  "kr": "실제원가분할",
  "en": "Actual Cost Splitting",
  "abbr": "",
  "desc": "코스트센터에 뭉쳐 있는 실제 비용을 어떤 생산 활동에 얼마나 썼는지에 따라 나누는 절차. 나눠야 활동별 실제 단가를 구할 수 있어 제조원가 결산의 첫 단추다.",
  "area": "co",
  "items": [
   "xmod-ml",
   "co-ml"
  ],
  "terms": [
   "cost-center",
   "activity-type",
   "actual-activity-price-calculation"
  ]
 },
 {
  "id": "allocation",
  "kr": "배부",
  "en": "Allocation",
  "abbr": "",
  "desc": "어느 부서 것인지 딱 잘라 말하기 어려운 간접비를 정해둔 기준(인원수, 면적 등)으로 나눠 갖는 처리. 코스트센터끼리, 또는 코스트센터에서 손익센터로 비용을 옮길 때 쓴다.",
  "area": "co",
  "items": [
   "co-alloc"
  ],
  "terms": [
   "cost-center",
   "profit-center",
   "settlement"
  ],
  "menus": [
   "AIAB",
   "KSU2",
   "KSU5"
  ]
 },
 {
  "id": "universal-allocation",
  "kr": "유니버설배부",
  "en": "Universal Allocation",
  "abbr": "",
  "desc": "S/4HANA에서 배부를 ACDOCA 위에서 바로 돌리는 기능. 별도 배부 원장을 거치지 않아 배부 결과가 재무와 관리회계에 동시에 같은 숫자로 보인다.",
  "area": "co",
  "items": [
   "co-alloc"
  ],
  "terms": [
   "allocation",
   "universal-journal",
   "cost-center"
  ],
  "menus": [
   "KSU2",
   "KSU5"
  ]
 },
 {
  "id": "overhead-calculation",
  "kr": "간접비계산",
  "en": "Overhead Calculation",
  "abbr": "",
  "desc": "생산오더에 직접 붙이기 어려운 간접비(간접노무비, 경비 등)를 미리 정한 비율로 얹어주는 결산 단계. 간접비를 얹고 나면 빌려준 쪽 코스트센터 잔액은 0이 된다.",
  "area": "co",
  "items": [
   "co-alloc"
  ],
  "terms": [
   "cost-center",
   "internal-order",
   "production-costing"
  ],
  "menus": [
   "CO43",
   "KSU2",
   "KSU5"
  ]
 },
 {
  "id": "cost-center-accounting",
  "kr": "코스트센터회계",
  "en": "Cost Center Accounting",
  "abbr": "CCA",
  "desc": "비용이 어디서 발생했는지 부서(코스트센터) 단위로 모아 관리하는 관리회계. 제조원가 결산은 여기서 시작한다. 비용 집계가 끝나야 배부·간접비·차이분석이 이어진다.",
  "area": "co",
  "items": [
   "co-ccenter",
   "co-alloc",
   "co-repost"
  ],
  "terms": [
   "cost-center",
   "cost-element",
   "allocation"
  ],
  "menus": [
   "KSU2",
   "KS01",
   "KS13",
   "KSB1",
   "KSU5"
  ]
 },
 {
  "id": "statistical-order",
  "kr": "통계오더",
  "en": "Statistical Order",
  "abbr": "",
  "desc": "실제 비용은 코스트센터에 그대로 두고, 참고용으로만 금액을 따로 모아보는 관리용 오더. 부산물 원가 흐름처럼 실제 배부와 별개로 통계를 내고 싶을 때 쓴다.",
  "area": "co",
  "items": [
   "co-order"
  ],
  "terms": [
   "internal-order",
   "cost-center"
  ],
  "menus": [
   "KL13"
  ]
 },
 {
  "id": "multilevel-costing",
  "kr": "다단계원가계산",
  "en": "Multilevel Costing",
  "abbr": "",
  "desc": "반제품에서 난 가격차이를 상위 제품으로 한 단계씩 올려 보내 최종 제품의 실제 원가를 구하는 계산. BOM 단계가 여러 개인 제조업에서 자재원장 결산의 핵심이다.",
  "area": "co",
  "items": [
   "co-costvar"
  ],
  "terms": [
   "material-ledger",
   "actual-costing",
   "price-variance"
  ],
  "menus": [
   "CK11N",
   "CK24",
   "CK40N",
   "KKS1"
  ]
 },
 {
  "id": "cost-component-structure",
  "kr": "원가구성요소",
  "en": "Cost Component Structure",
  "abbr": "",
  "desc": "제품원가를 재료비·노무비·경비 같은 원가요소 유형별로 나눠 보는 구조. 표준원가 추정 때 원가요소별로 금액을 갈라 계산하고, 제조원가명세서에서 원가 구조를 읽는 기준이 된다. 한 현장에서는 타계정을 평가클래스별 GL로 나누지 않기로 해 GL만으로는 명세서 구분이 안 되니 자재원장 문서로 구분하는 방안이 거론됐다.",
  "area": "co",
  "items": [
   "prodcost"
  ],
  "terms": [
   "multilevel-costing",
   "material-ledger"
  ]
 },
 {
  "id": "variance-analysis",
  "kr": "차이분석",
  "en": "Variance Analysis",
  "abbr": "",
  "desc": "표준원가와 실제원가가 왜 어긋났는지 재료비·노무비·경비로 쪼개 원인을 찾는 분석. 차이가 크면 표준을 고치거나 현장을 손본다.",
  "area": "co",
  "items": [
   "co-costvar"
  ],
  "terms": [
   "production-costing",
   "standard-cost-valuation",
   "actual-costing"
  ],
  "menus": [
   "CK11N",
   "CK24",
   "CK40N",
   "KKS1"
  ]
 },
 {
  "id": "production-variance-analysis",
  "kr": "생산차이분석",
  "en": "Production Variance Analysis",
  "abbr": "",
  "desc": "생산오더별로 표준 투입 대비 실제 투입의 차이를 계산해 손익으로 정산하는 절차. 수량 차이와 가격 차이를 구분해 어디서 새는지를 본다.",
  "area": "co",
  "items": [
   "co-costvar"
  ],
  "terms": [
   "variance-analysis",
   "production-costing",
   "settlement"
  ],
  "menus": [
   "CK11N",
   "CK24",
   "CK40N",
   "KKS1"
  ]
 },
 {
  "id": "budget-planning",
  "kr": "예산관리",
  "en": "Budgeting and Planning",
  "abbr": "",
  "desc": "부서·프로젝트별로 쓸 수 있는 돈의 한도를 미리 정하고 집행을 통제하는 관리. S/4HANA에서는 내부오더나 프로젝트에 예산을 걸어 초과 집행을 막는다.",
  "area": "co",
  "items": [
   "co-version",
   "co-order-budget"
  ],
  "terms": [
   "internal-order",
   "cost-center"
  ]
 },
 {
  "id": "allocation-base",
  "kr": "배부기준",
  "en": "Allocation Base",
  "abbr": "",
  "desc": "간접비를 나눌 때 쓰는 자(기준). 인원수·면적·매출액처럼 합리적인 기준을 정해야 배부 결과가 설득력을 갖는다. CO 배부 사이클의 핵심 설정이다.",
  "area": "co",
  "items": [
   "co-alloc",
   "co-skf"
  ],
  "terms": [
   "allocation",
   "cost-center",
   "profitability-analysis"
  ],
  "menus": [
   "KSU2",
   "KK04",
   "KSU5",
   "KK01",
   "KB31N"
  ]
 },
 {
  "id": "by-product-accounting",
  "kr": "부산물원가배분",
  "en": "By-product Accounting",
  "abbr": "",
  "desc": "주산품과 함께 나오는 부산물에 원가를 나눠주는 회계 처리. 부산물은 보통 순실현가치로 평가하고 나머지를 주산품이 가져가는 식으로 배분한다.",
  "area": "co",
  "items": [
   "co-costvar"
  ],
  "terms": [
   "production-costing",
   "statistical-order",
   "material-ledger",
   "co-product",
   "joint-production"
  ],
  "menus": [
   "CK11N",
   "CK24",
   "CK40N",
   "KKS1"
  ]
 },
 {
  "id": "co-product",
  "kr": "연산품",
  "en": "Co-product",
  "abbr": "",
  "desc": "공동생산에서 같이 나온 제품 중 주된 것들이다. 총원가를 배분 구조(동등수 비율)로 나눠 가져간다. 예: 총원가 200, 배분 구조 3:2면 A 120, B 80. 입고는 이동유형 101이다. 자재마스터에 연산품 지표를 켜고, 배분 구조는 자재마스터 원가 뷰에 두며 생산버전마다 따로 둘 수 있다.",
  "area": "co",
  "items": [],
  "terms": [
   "joint-production",
   "by-product-accounting"
  ]
 },
 {
  "id": "joint-production",
  "kr": "공동생산",
  "en": "Joint Production",
  "abbr": "",
  "desc": "한 공정에서 제품이 두 개 이상 같이 나오는 일이다. 연산품과 부산물이 함께 나올 수 있다. 연산품은 총원가를 배분 구조로 나눠 갖고, 부산물은 순실현가치(NRV)로 평가해 총원가에서 먼저 뺀다.",
  "area": "co",
  "items": [],
  "terms": [
   "co-product",
   "by-product-accounting"
  ]
 },
 {
  "id": "other-account-substitution",
  "kr": "타계정대체",
  "en": "Other Account Substitution",
  "abbr": "",
  "desc": "재고자산이 매출이 아닌 용도로 나갈 때 매출원가가 아니라 다른 계정으로 대체하는 전표다. 생산품 자가소모·자사제작 고정자산·외주생산품 선물·접대비 세 갈래가 하나의 묶음이다.",
  "area": "co",
  "items": [],
  "terms": [
   "self-consumption",
   "own-produced-fixed-asset",
   "business-gift-supply",
   "personal-supply"
  ]
 },
 {
  "id": "self-consumption",
  "kr": "자가소모",
  "en": "Self-Consumption",
  "abbr": "",
  "desc": "생산품을 사업용으로 내부에서 쓰는 일이다. 재고자산이 줄고 소모품비 등 비용이 느는 타계정대체다. SAP에서는 이동유형 201(코스트센터로 내부 소비)이 대표적이고, 오더면 261, 프로젝트면 221이다. 계정결정은 GBB-VBR(내부 소비), 대변은 BSX 재고계정이다. 사업용으로 쓰면 간주공급이 아니고, 임직원 개인 사용·명절선물처럼 사업과 직접 관계없이 나가면 개인적 공급으로 시가 과세다.",
  "area": "co",
  "items": [],
  "terms": [
   "other-account-substitution",
   "personal-supply",
   "deemed-supply"
  ]
 },
 {
  "id": "own-produced-fixed-asset",
  "kr": "자사제작 고정자산",
  "en": "Own-Produced Fixed Asset",
  "abbr": "",
  "desc": "제품을 유형자산으로 사용하는 일이다. 재고자산이 줄고 유형자산이 느는 자본화로, 취득원가는 제조원가다(K-IFRS 제1016호, 자가제작 자산의 원가는 취득한 자산과 같은 원칙). SAP 길은 두 가지다. 정산 길은 투자형 내부오더(KO01)나 투자 프로파일을 단 WBS에 원가를 모으고 KO88·CJ88 정산으로 건설중자산(AUC)에 올렸다가 완공 후 AIAB·AIBU로 본자산에 정산한다. 생산오더 자체를 자산으로 정산하는 방법도 있다(정산 규칙 수신자를 자산 FXA로). 직접 출고 길은 이동유형 241(자산으로 소비)로 제품을 바로 자산에 출고한다. 과세사업용 고정자산으로 쓰면 간주공급이 아니다.",
  "area": "aa",
  "items": [],
  "terms": [
   "other-account-substitution",
   "deemed-supply",
   "acquire-to-decommission"
  ]
 },
 {
  "id": "deemed-supply",
  "kr": "자가공급",
  "en": "Deemed Supply",
  "abbr": "",
  "desc": "부가가치세법 제10조 간주공급이다. 재화를 실제로 팔지 않았는데도 세법이 공급으로 보는 경우로, 네 갈래가 있다. 면세사업 전용(제10조 제1항, 과세사업용 재화를 면세사업에 전용할 때), 개인적 공급(제10조 제4항), 사업상 증여(제10조 제5항), 폐업 시 잔존재화가 그것이다. 과세표준은 시가다.",
  "area": "tax",
  "items": [],
  "terms": [
   "business-gift-supply",
   "personal-supply",
   "other-account-substitution"
  ]
 },
 {
  "id": "business-gift-supply",
  "kr": "사업상 증여",
  "en": "Business Gift Supply",
  "abbr": "",
  "desc": "거래처에 재화를 무상으로 증여하는 일이다. 부가가치세법 제10조 제5항 간주공급이라, 원래 판매용으로 만들어 매입세액 공제를 받은 제품이면 시가를 과세표준으로 매출세액을 신고한다. 단, 처음부터 접대 목적으로 사서 매입세액을 공제받은 거면 간주공급 매출 신고가 아니라 공제받은 세액을 되돌리는 수정신고로 정리한다. 기업업무추진비 관련 매입세액은 애초에 공제 대상이 아니다(제39조 제1항 제6호). 불특정 다수에게 광고선전 목적으로 뿌리는 판촉물·견본품은 간주공급에서 빠진다.",
  "area": "tax",
  "items": [],
  "terms": [
   "deemed-supply",
   "other-account-substitution"
  ]
 },
 {
  "id": "personal-supply",
  "kr": "개인적 공급",
  "en": "Personal Supply",
  "abbr": "",
  "desc": "임직원에게 재화를 무상으로 제공하는 일이다. 부가가치세법 제10조 제4항 간주공급으로, 명절선물처럼 사업과 직접 관계없이 나가면 시가로 과세한다. 원칙 과세지만 시행령 제19조의2에서 경조사·설날·추석·창립기념일·생일 등 직원 복리후생 재화는 각 목별로 1인당 연간 10만원까지 재화의 공급으로 보지 않는다.",
  "area": "tax",
  "items": [],
  "terms": [
   "deemed-supply",
   "self-consumption"
  ]
 },
 {
  "id": "production-costing",
  "kr": "생산원가계산",
  "en": "Production Costing",
  "abbr": "CO-PC",
  "desc": "생산오더에 들어간 재료비·노무비·경비를 모아 제품 하나의 원가를 계산하는 관리회계. 표준원가와 비교해 차이를 내고, 자재원장으로 실제원가를 확정한다.",
  "area": "co",
  "items": [
   "co-costvar",
   "co-ml"
  ],
  "terms": [
   "internal-order",
   "actual-costing",
   "variance-analysis"
  ],
  "menus": [
   "CK11N",
   "CK24",
   "CK40N",
   "KKS1"
  ]
 },
 {
  "id": "wip-accounting",
  "kr": "재공품회계",
  "en": "WIP Accounting",
  "abbr": "WIP",
  "desc": "아직 다 만들지 못한 채 공정에 걸쳐 있는 제품(재공품)의 가치를 계산하는 처리. 투입된 비용에서 완성품으로 빠진 것을 빼고 남은 금액을 재고자산으로 잡는다.",
  "area": "co",
  "items": [
   "co-ml"
  ],
  "terms": [
   "production-costing",
   "settlement",
   "material-ledger"
  ]
 },
 {
  "id": "gbb",
  "kr": "GBB",
  "en": "Offsetting Entry for Inventory Posting",
  "abbr": "",
  "desc": "자재가 움직일 때(입고·출고·이동) 상대 계정을 자동으로 정해주는 OBYC의 대표 트랜잭션 키. 평가클래스와 이동유형을 보고 재고·소비·차이 계정을 골라 전표를 만든다.",
  "area": "xmod",
  "items": [
   "xmod-obyc"
  ],
  "terms": [
   "obyc",
   "material-ledger",
   "inventory-accounting"
  ],
  "menus": [
   "MIGO"
  ]
 },
 {
  "id": "invoice-verification",
  "kr": "송장검증",
  "en": "Invoice Verification",
  "abbr": "",
  "desc": "공급처가 보낸 청구서와 실제 입고 내역을 대조해 지급할 금액을 확정하는 절차(MIRO). 입고·발주·송장 세 가지를 맞추는 3자 대조로 틀린 청구를 걸러낸다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "gr-ir",
   "automatic-payment",
   "reconciliation-account"
  ]
 },
 {
  "id": "movement-type-grouping",
  "kr": "이동유형그룹",
  "en": "Movement Type Grouping",
  "abbr": "",
  "desc": "자재 이동유형을 몇 개씩 묶어 가격차이 계정을 다르게 쓰는 설정. 자재원장 결산 때 이동유형별로 차이 계정을 나누고 싶을 때 쓴다.",
  "area": "xmod",
  "items": [
   "xmod-assetpo"
  ],
  "terms": [
   "material-ledger",
   "price-variance",
   "obyc"
  ],
  "menus": [
   "MIRO"
  ]
 },
 {
  "id": "p2p",
  "kr": "P2P",
  "en": "Procure to Pay",
  "abbr": "",
  "desc": "구매요청부터 발주·입고·송장검증·지급까지 이어지는 구매-지급 전 과정. FI와 만나면 입고 때 GR/IR, 송장 때 채무, 지급 때 출금이 자동으로 찍힌다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "gr-ir",
   "invoice-verification",
   "automatic-payment"
  ]
 },
 {
  "id": "mm-module",
  "kr": "MM",
  "en": "Materials Management",
  "abbr": "",
  "desc": "자재·구매·재고를 맡는 물류 모듈. FI와는 입고(재고자산), 송장(채무), 지급(현금) 지점에서 전표로 연결된다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "material-master",
   "inventory-accounting",
   "gr-ir"
  ]
 },
 {
  "id": "inventory-accounting",
  "kr": "재고회계",
  "en": "Inventory Accounting",
  "abbr": "",
  "desc": "자재가 들어오고 나가는 흐름을 금액으로 기록해 재고자산 가치를 관리하는 회계. 입고는 재고자산 증가, 출고는 매출원가 또는 소비로 잡힌다.",
  "area": "xmod",
  "items": [
   "xmod-obyc",
   "xmod-ml"
  ],
  "terms": [
   "material-ledger",
   "gbb",
   "standard-cost-valuation"
  ],
  "menus": [
   "MIGO"
  ]
 },
 {
  "id": "special-stock",
  "kr": "특별재고",
  "en": "Special Stock",
  "abbr": "",
  "desc": "일반 재고와 따로 관리하는 재고. 지시자로 구분한다. E는 수주오더 재고로 해당 오더 전용이고, Q는 프로젝트 재고로 WBS에 귀속되며, K는 위탁 재고로 공급업체 소유라 소비하기 전에는 금액이 없고, O는 외주 재고로 우리 소유이나 외주처에 있다. 소급 조회는 MB5B에서 재고 유형 특별재고와 지시자, 특정 번호(수주오더 번호·WBS 요소 등), 날짜를 함께 지정한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "inventory-accounting",
   "material-ledger"
  ]
 },
 {
  "id": "standard-cost-valuation",
  "kr": "표준원가평가",
  "en": "Standard Cost Valuation",
  "abbr": "",
  "desc": "자재를 실제 가격이 아니라 미리 정한 표준가격으로 평가하는 방식. 표준과 실제의 차이는 가격차이로 모아 자재원장에서 나중에 정산한다.",
  "area": "xmod",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "material-ledger",
   "price-variance",
   "bom"
  ]
 },
 {
  "id": "price-variance",
  "kr": "가격차이",
  "en": "Price Variance",
  "abbr": "",
  "desc": "표준가격과 실제 매입·제조 가격의 차이. 자재원장 결산 때 이 차이를 재고와 매출원가에 나눠 실제에 가깝게 고친다.",
  "area": "xmod",
  "items": [
   "xmod-obyc"
  ],
  "terms": [
   "standard-cost-valuation",
   "material-ledger",
   "multilevel-costing"
  ],
  "menus": [
   "MIGO"
  ]
 },
 {
  "id": "order-to-cash",
  "kr": "O2C",
  "en": "Order to Cash",
  "abbr": "",
  "desc": "고객 주문부터 출고·청구·수금까지 이어지는 판매-회수 전 과정. FI와 만나면 출고 때 매출원가, 청구 때 매출채권과 매출이 자동으로 찍힌다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "credit-management",
   "dunning",
   "revenue-recognition"
  ]
 },
 {
  "id": "sd-module",
  "kr": "SD",
  "en": "Sales and Distribution",
  "abbr": "",
  "desc": "주문·출고·청구를 맡는 영업 물류 모듈. FI와는 매출(수익), 매출채권, 세금 지점에서 전표로 연결된다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "credit-management",
   "vkoa",
   "revenue-recognition"
  ]
 },
 {
  "id": "mrp",
  "kr": "MRP",
  "en": "Material Requirements Planning",
  "abbr": "",
  "desc": "앞으로 필요한 자재가 언제 얼마나 모자라는지 계산해 구매요청을 자동으로 만드는 계획 기능. BOM과 재고·주문 정보를 보고 소요량을 전개한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "material-master",
   "bom",
   "inventory-accounting"
  ]
 },
 {
  "id": "material-ledger-closing",
  "kr": "자재원장결산",
  "en": "Material Ledger Closing",
  "abbr": "",
  "desc": "CKMLCP를 돌려 자재별 실제 단가를 확정하는 월 결산 절차. 가격차이를 재고와 소비에 배부하고, 다단계로 올려 최종 제품 원가를 확정한다.",
  "area": "close",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "material-ledger",
   "actual-costing",
   "consumption-revaluation"
  ]
 },
 {
  "id": "consumption-revaluation",
  "kr": "소비재평가",
  "en": "Consumption Revaluation",
  "abbr": "",
  "desc": "자재원장 결산에서 가격차이를 이미 쓴(소비된) 수량에 나눠 실제 원가로 고치는 단계. 기말재고가 아닌 당기 소비분에 대한 차이를 손익 쪽에 반영한다.",
  "area": "close",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "material-ledger-closing",
   "price-variance",
   "movement-type-grouping",
   "coc"
  ]
 },
 {
  "id": "self-level-variance",
  "kr": "자기레벨차이",
  "en": "Single-Level Variance",
  "abbr": "",
  "desc": "제품레벨에서 발생한 가격차이. 제조 간접비처럼 그 제품에서 직접 생긴 차이로, 하위레벨에서 올라온 차이와는 태어난 층이 다르다.",
  "area": "close",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "consumption-revaluation",
   "price-variance",
   "actual-costing"
  ]
 },
 {
  "id": "lower-level-variance",
  "kr": "하위레벨차이",
  "en": "Multilevel Variance",
  "abbr": "",
  "desc": "원재료레벨에서 발생한 가격차이가 연결된 제품의 가격차이로 올라가 얹힌 것. 소비재평가차이는 월중 표준원가로 흐른 물류를 자기·하위레벨 차이로 산출된 제품 가격차이로 나눠, 출고분과 기말재고분으로 배부한다.",
  "area": "close",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "consumption-revaluation",
   "price-variance",
   "actual-costing"
  ]
 },
 {
  "id": "manufacturing-cost-closing",
  "kr": "제조원가결산",
  "en": "Manufacturing Cost Closing",
  "abbr": "",
  "desc": "한 달 동안 공장에서 든 비용을 모아 제품 원가를 확정하는 결산. 코스트센터 마감→간접비→차이분석→자재원장 순서로 돌린다.",
  "area": "close",
  "items": [
   "xmod-ml"
  ],
  "terms": [
   "production-costing",
   "material-ledger-closing",
   "closing-cockpit"
  ]
 },
 {
  "id": "closing-monitor",
  "kr": "결산모니터",
  "en": "Closing Monitor",
  "abbr": "",
  "desc": "결산 때 해야 할 일(감가상각·외화평가·GR/IR조정 등)의 진행 상태를 한 화면에서 보는 기능. 누가 어디까지 했는지 보여줘 결산을 빨리 닫게 돕는다.",
  "area": "close",
  "items": [
   "close-cockpit"
  ],
  "terms": [
   "closing-cockpit",
   "accrual-engine",
   "foreign-currency-valuation"
  ]
 },
 {
  "id": "closing-automation",
  "kr": "결산자동화",
  "en": "Financial Closing Automation",
  "abbr": "",
  "desc": "반복되는 결산 작업을 스케줄로 돌려 사람이 손대지 않게 하는 것. 결산콕핏의 작업 목록을 자동 실행해 결산 기간을 단축한다.",
  "area": "close",
  "items": [
   "close-cockpit"
  ],
  "terms": [
   "closing-cockpit",
   "recurring-entry",
   "accrual-engine"
  ]
 },
 {
  "id": "asset-revaluation",
  "kr": "자산재평가",
  "en": "Asset Revaluation",
  "abbr": "",
  "desc": "토지 같은 자산의 장부가액을 시장 가치에 맞게 다시 매기는 처리. 재평가 차액은 자본(재평가잉여금)에 쌓는다.",
  "area": "aa",
  "items": [
   "aa-transtype"
  ],
  "terms": [
   "asset-class",
   "depreciation-area",
   "sub-ledger"
  ],
  "menus": [
   "ABAW",
   "AS01",
   "AS05",
   "AW01N",
   "F-90"
  ]
 },
 {
  "id": "post-capitalization",
  "kr": "자본적지출",
  "en": "Post-Capitalization",
  "abbr": "",
  "desc": "이미 쓰고 있는 자산에 가치를 올리는 큰 수리를 했을 때 그 돈을 비용이 아니라 자산 원가에 얹는 처리. 내용연수가 늘어나는 효과가 있다.",
  "area": "aa",
  "items": [
   "aa-transtype"
  ],
  "terms": [
   "asset-class",
   "depreciation-key",
   "sub-ledger"
  ],
  "menus": [
   "AS01",
   "AS05",
   "AW01N",
   "F-90",
   "AB08"
  ]
 },
 {
  "id": "declining-balance-method",
  "kr": "정률법",
  "en": "Declining Balance Method",
  "abbr": "",
  "desc": "처음엔 많이, 갈수록 적게 감가상각하는 체감상각법. 자산 가치가 초기에 빨리 떨어지는 설비에 어울린다. 감가상각키에 상각 방법을 담는다.",
  "area": "aa",
  "items": [
   "aa-depkey"
  ],
  "terms": [
   "depreciation-key",
   "depreciation-area",
   "chart-of-depreciation"
  ],
  "menus": [
   "AFAB"
  ]
 },
 {
  "id": "acquire-to-decommission",
  "kr": "자산생애주기",
  "en": "Acquire to Decommission",
  "abbr": "A2D",
  "desc": "자산의 취득부터 운영·유지보수·폐기까지 전 생애를 하나로 보는 프로세스. FI-AA는 이 흐름 중 취득·감가상각·폐기의 회계 처리를 맡는다.",
  "area": "aa",
  "items": [],
  "terms": [
   "asset-class",
   "asset-retirement",
   "sub-ledger"
  ]
 },
 {
  "id": "apc",
  "kr": "자산 취득·생산원가",
  "en": "Acquisition and Production Costs",
  "abbr": "APC",
  "desc": "자산의 취득·생산원가를 뜻하는 약자. 자산의 장부가액은 이 취득·생산원가를 기준으로 잡히고, 감가상각도 이 금액에서 계산된다.",
  "area": "aa",
  "items": [
   "aa-acctdet"
  ],
  "terms": [
   "acquire-to-decommission",
   "asset-class"
  ]
 },
 {
  "id": "lease-accounting",
  "kr": "리스회계",
  "en": "Lease Accounting",
  "abbr": "",
  "desc": "리스 계약을 IFRS 16 기준으로 회계 처리하는 것. 임차인은 사용권자산과 리스부채를 잡고, 매달 이자와 감가상각을 나눠 인식한다.",
  "area": "aa",
  "items": [],
  "terms": [
   "right-of-use-asset",
   "asset-class",
   "sub-ledger"
  ]
 },
 {
  "id": "right-of-use-asset",
  "kr": "사용권자산",
  "en": "Right-of-Use Asset",
  "abbr": "ROU",
  "desc": "리스로 빌려 쓰는 자산에 대한 사용 권리를 자산으로 잡은 것. 리스부채와 함께 재무상태표에 올라가고 리스 기간 동안 감가상각한다.",
  "area": "aa",
  "items": [],
  "terms": [
   "lease-accounting",
   "asset-class",
   "depreciation-area"
  ]
 },
 {
  "id": "asset-retirement",
  "kr": "자산폐기",
  "en": "Asset Retirement",
  "abbr": "",
  "desc": "다 쓴 자산을 팔거나 버리며 장부에서 없애는 처리. 처분 금액과 장부가액의 차이는 처분손익으로 잡고 감가상각을 멈춘다.",
  "area": "aa",
  "items": [
   "aa-transtype"
  ],
  "terms": [
   "asset-class",
   "physical-inventory-verification",
   "sub-ledger"
  ],
  "menus": [
   "ABAVN",
   "AS01",
   "AS05",
   "AW01N",
   "F-90"
  ]
 },
 {
  "id": "physical-inventory-verification",
  "kr": "재물조사",
  "en": "Physical Inventory Verification",
  "abbr": "",
  "desc": "장부상 자산 목록과 실제 있는 자산을 대조하는 실사. 없어진 건 폐기하고, 찾아낸 건 등록하며 장부를 현실에 맞춘다.",
  "area": "aa",
  "items": [],
  "terms": [
   "asset-class",
   "asset-retirement",
   "sub-ledger"
  ]
 },
 {
  "id": "bank-interface",
  "kr": "은행인터페이스",
  "en": "Bank Interface",
  "abbr": "",
  "desc": "ERP와 은행을 연결해 입출금 내역을 받아오고 지급 지시를 보내는 연동. 펌뱅킹이 대표적이며, 들어온 내역으로 전표를 자동 생성한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "firmbanking",
   "house-bank",
   "bank-master"
  ]
 },
 {
  "id": "firmbanking",
  "kr": "펌뱅킹",
  "en": "Firm Banking",
  "abbr": "",
  "desc": "회사 시스템과 은행을 전용선으로 직접 연결해 이체·조회를 실시간 처리하는 서비스. 대량 지급을 은행에 가지 않고 ERP에서 바로 날린다.",
  "area": "bank",
  "items": [],
  "terms": [
   "bank-interface",
   "automatic-payment",
   "house-bank"
  ]
 },
 {
  "id": "treasury-management",
  "kr": "자금관리",
  "en": "Treasury Management",
  "abbr": "TR",
  "desc": "회사의 현금 흐름과 금융거래를 한데 모아 관리하는 영역. 현금 포지션 파악, 지급·차입·예적금 같은 금융상품을 여기서 다룬다.",
  "area": "bank",
  "items": [],
  "terms": [
   "cash-flow-planning",
   "bank-interface",
   "house-bank"
  ]
 },
 {
  "id": "cash-flow-planning",
  "kr": "자금수지계획",
  "en": "Cash Flow Planning",
  "abbr": "",
  "desc": "앞으로 들어오고 나갈 현금을 미리 짜보는 계획. 손익이 아니라 현금 기준으로 세워 자금이 모자랄 때를 대비한다. 자금수지 리포트는 기초자금에 수입을 더하고 지출을 빼서 기말자금을 보여주며, 수입·지출은 경상·투자·금융으로 나눈다.",
  "area": "bank",
  "items": [],
  "terms": [
   "treasury-management",
   "firmbanking",
   "bank-interface"
  ]
 },
 {
  "id": "journal-entry-api",
  "kr": "전표API",
  "en": "Journal Entry API",
  "abbr": "",
  "desc": "외부 시스템의 거래 데이터를 SAP로 보내 전표를 자동으로 만드는 표준 인터페이스. S/4HANA Public에서는 외부 전표 연동의 정석이다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document",
   "document-type",
   "document-management"
  ]
 },
 {
  "id": "predictive-accounting",
  "kr": "예측회계",
  "en": "Predictive Accounting",
  "abbr": "",
  "desc": "판매오더 같은 물류 데이터를 미리 재무에 반영해 미래 손익을 내다보는 기능. 결산 전에도 이번 달 실적이 어떻게 될지 가늠한다.",
  "area": "gl",
  "items": [],
  "terms": [
   "universal-journal",
   "order-to-cash",
   "document"
  ]
 },
 {
  "id": "green-ledger",
  "kr": "그린원장",
  "en": "Green Ledger",
  "abbr": "",
  "desc": "탄소 배출량을 재무 데이터와 함께 관리하는 원장 개념. 코스트센터·손익센터 단위로 탄소 비용을 모아 ESG 보고의 근거로 쓴다.",
  "area": "gl",
  "items": [
   "gl-ledger",
   "gl-ledger-group"
  ],
  "terms": [
   "ledger",
   "cost-center",
   "profit-center"
  ],
  "menus": [
   "FAGLB03",
   "FAGLL03",
   "FBL3N",
   "S_ALR_87012282",
   "FAGL_FCV"
  ]
 },
 {
  "id": "ledger-scenario",
  "kr": "원장시나리오",
  "en": "Ledger Scenario",
  "abbr": "",
  "desc": "원장마다 어떤 회계 기준(로컬/IFRS 등)으로 기록할지 정하는 S/4HANA 설정. 한 번 저장하면 바꾸기 어려워 처음 설계가 중요하다.",
  "area": "gl",
  "items": [
   "gl-ledger"
  ],
  "terms": [
   "ledger",
   "ledger-group",
   "fiscal-year-variant"
  ],
  "menus": [
   "FAGLB03",
   "FAGLL03",
   "FBL3N",
   "S_ALR_87012282",
   "FAGL_FCV"
  ]
 },
 {
  "id": "document-management",
  "kr": "전표관리",
  "en": "Document Management",
  "abbr": "",
  "desc": "전표의 생성·승인·추적을 체계화하는 업무. 누가 언제 어떤 전표를 만들었는지 이력이 남아야 결산 때 믿고 쓸 수 있다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document",
   "document-type",
   "change-document"
  ]
 },
 {
  "id": "revenue-recognition",
  "kr": "수익인식",
  "en": "Revenue Recognition",
  "abbr": "",
  "desc": "물건을 넘기거나 서비스를 다 했을 때 비로소 매출로 잡는 원칙. 대금을 먼저 받았으면 선수금(부채)으로 두었다가 인도 시점에 매출로 돌린다.",
  "area": "gl",
  "items": [
   "xmod-vkoa",
   "xmod-sdbill"
  ],
  "terms": [
   "document",
   "down-payment",
   "order-to-cash",
   "bs-account-assignment"
  ]
 },
 {
  "id": "contract-asset-liability",
  "kr": "계약자산·계약부채",
  "en": "Contract Asset / Contract Liability",
  "abbr": "",
  "desc": "수익은 인식했는데 아직 청구하지 않았으면 계약자산(미수수익), 대금은 먼저 받았는데 아직 수익으로 잡지 않았으면 계약부채(선수수익)로 잡는다. 같은 고객 계약 안에서 청구 요소별로 따로 남으면 프로젝트 헤더 단위에서 상계해 하나로 보여준다. 인식한 수익·청구액·프로젝트 손익은 그대로고, 바뀌는 건 대차대조표 표시뿐이다.",
  "area": "gl",
  "items": [
   "ebrr"
  ],
  "terms": [
   "revenue-recognition",
   "bs-account-assignment",
   "wbs-element"
  ]
 },
 {
  "id": "consolidation",
  "kr": "연결회계",
  "en": "Consolidation",
  "abbr": "",
  "desc": "본사와 자회사들을 하나의 회사처럼 합쳐 재무제표를 만드는 회계. S/4HANA에서는 Group Reporting에서 내부거래를 상계하고 합산한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "intercompany",
   "consolidation-adjustment",
   "intercompany-elimination",
   "cross-company-clearing-account",
   "internal-control-financial-reporting",
   "equity-method"
  ]
 },
 {
  "id": "internal-control-financial-reporting",
  "kr": "내부회계관리제도",
  "en": "Internal Control over Financial Reporting",
  "abbr": "ICFR",
  "desc": "재무보고의 신뢰성을 확보하기 위한 내부통제 체계다. 별도재무제표 기준에서 시작해 연결재무제표 기준으로 확대 적용하는 제도가 연결내부회계관리제도다. 그룹 차원의 평가·보고 대상 범위 선정, 모회사와 자회사의 설계·운영 평가 확대, IT 통제 강화가 특징이다. SAP GRC Process Control·Access Control이 통제 설계·운영 평가·증적 관리를 받친다.",
  "area": "grc",
  "items": [],
  "terms": [
   "consolidation"
  ]
 },
 {
  "id": "equity-method",
  "kr": "지분법",
  "en": "Equity Method",
  "abbr": "",
  "desc": "관계기업이나 공동기업에 대한 투자를 최초에 원가로 인식하고, 취득시점 이후 발생한 피투자자의 순자산 변동액 중 투자자의 몫을 해당 투자자산에 가감하여 보고하는 회계처리방법이다. 투자자의 당기순손익에는 피투자자의 당기순손익 중 투자자의 몫이, 기타포괄손익에는 피투자자의 기타포괄손익 중 투자자의 몫이 포함된다. 피투자자에게서 받은 분배액은 배당수익이 아니라 투자자산의 장부금액을 줄여준다. 기업회계기준서 제1109호 '금융상품'은 지분법 투자지분에 적용하지 않아 지분법 투자주식은 FVPL/FVOCI 평가 대상이 아니다. SAP Group Reporting에서는 연결방법 중 하나로, 전액 투자 제거를 하지 않고 지분법투자주식 한 줄로만 연결재무제표에 넣는 Equity Method (No Full Elimination)다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "consolidation",
   "financial-assets"
  ]
 },
 {
  "id": "consolidation-adjustment",
  "kr": "연결조정",
  "en": "Consolidation Adjustment",
  "abbr": "",
  "desc": "각 회사의 재무제표를 합치기 전후에 중복을 없애고 기준을 맞추는 조정. 내부거래 상계와 미실현이익 제거가 대표적이다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "consolidation",
   "intercompany-elimination",
   "unrealized-profit-elimination"
  ]
 },
 {
  "id": "intercompany-elimination",
  "kr": "내부거래상계",
  "en": "Intercompany Elimination",
  "abbr": "",
  "desc": "그룹 안에서 오간 매출·매입·채권·채무를 연결재무제표에서 지워 없애는 처리. 안 지우면 그룹 전체 숫자가 부풀려 보인다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "intercompany",
   "consolidation-adjustment",
   "consolidation",
   "cross-company-clearing-account"
  ]
 },
 {
  "id": "unrealized-profit-elimination",
  "kr": "미실현이익제거",
  "en": "Unrealized Profit Elimination",
  "abbr": "",
  "desc": "그룹 안에서 주고받은 재고·자산에 숨어 있는 이익을 연결결산에서 빼는 조정. 아직 밖에 팔지 않았으니 이익으로 볼 수 없다는 원칙이다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "consolidation-adjustment",
   "intercompany-elimination",
   "consolidation",
   "unrealized-profit"
  ]
 },
 {
  "id": "downstream-sale",
  "kr": "하향판매",
  "en": "Downstream Sale",
  "abbr": "",
  "desc": "지배기업이 종속기업에 파는 내부거래다. 손익은 지배기업 장부에 잡힌다. 미실현이익은 연결에서 전액 제거하고 지배기업 소유주가 전액 부담한다. 비지배지분은 안 건드린다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "upstream-sale",
   "unrealized-profit",
   "unrealized-profit-elimination",
   "consolidation"
  ]
 },
 {
  "id": "upstream-sale",
  "kr": "상향판매",
  "en": "Upstream Sale",
  "abbr": "",
  "desc": "종속기업이 지배기업에 파는 내부거래다. 손익은 종속기업 장부에 잡힌다. 미실현이익은 연결에서 전액 제거하되 지배기업 소유주와 비지배주주가 지분율대로 나눠 부담한다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "downstream-sale",
   "unrealized-profit",
   "unrealized-profit-elimination",
   "consolidation"
  ]
 },
 {
  "id": "unrealized-profit",
  "kr": "미실현이익",
  "en": "Unrealized Profit",
  "abbr": "",
  "desc": "내부거래로 산 자산이 기말까지 그룹 밖으로 팔리지 않고 남아 있을 때 그 자산에 포함된 내부 이익이다. 기말 재고에 남은 이전가격 금액에 판매 법인의 매출총이익률을 곱해 구한다. 제거하면 일시적차이가 생겨 이연법인세도 잡고, 다음 기에 남은 재고가 그룹 밖으로 팔리면 실현된다.",
  "area": "xmod",
  "items": [],
  "terms": [
   "downstream-sale",
   "upstream-sale",
   "unrealized-profit-elimination",
   "consolidation"
  ]
 },
 {
  "id": "ara",
  "kr": "ARA",
  "en": "Access Risk Analysis",
  "abbr": "ARA",
  "desc": "사용자·역할·프로필·HR 개체에 숨어 있는 SoD 충돌과 위험 권한을 찾아내는 분석 기능이다. 실시간·오프라인·교차 시스템 분석과 변경 시뮬레이션을 지원한다.",
  "area": "grc",
  "items": [],
  "terms": [
   "sod",
   "arm",
   "mitigating-control"
  ]
 },
 {
  "id": "arm",
  "kr": "ARM",
  "en": "Access Request Management",
  "abbr": "ARM",
  "desc": "권한 요청과 승인을 티켓 기반 워크플로로 관리하는 기능이다. 요청·승인 단계에서 위험 분석을 함께 수행할 수 있다.",
  "area": "grc",
  "items": [],
  "terms": [
   "ara",
   "hr-trigger",
   "role-certification"
  ]
 },
 {
  "id": "sod",
  "kr": "SoD",
  "en": "Segregation of Duties",
  "abbr": "SoD",
  "desc": "서로 견제해야 하는 직무를 한 사람이 겸하지 못하게 나누는 원칙이다. 대표 예로 벤더마스터 생성과 송장 전기의 분리가 있다.",
  "area": "grc",
  "items": [],
  "terms": [
   "ara",
   "mitigating-control",
   "preventive-control",
   "detective-control"
  ]
 },
 {
  "id": "mitigating-control",
  "kr": "완화통제",
  "en": "Mitigating Control",
  "abbr": "",
  "desc": "SoD 충돌을 없앨 수 없을 때 대신 두는 보완 장치다. 위험과 연결해 유효기간·승인자·모니터를 정하고, 이상 행위 시 알림을 보낸다.",
  "area": "grc",
  "items": [],
  "terms": [
   "sod",
   "ara",
   "preventive-control",
   "detective-control"
  ]
 },
 {
  "id": "preventive-control",
  "kr": "예방통제",
  "en": "Preventive Control",
  "abbr": "",
  "desc": "위험한 권한 조합이 애초에 생기지 않게 막는 통제다. 예: 벤더마스터 생성 권한과 송장 전기 권한을 같은 사용자에게 주지 않는다.",
  "area": "grc",
  "items": [],
  "terms": [
   "detective-control",
   "sod",
   "mitigating-control"
  ]
 },
 {
  "id": "detective-control",
  "kr": "적발통제",
  "en": "Detective Control",
  "abbr": "",
  "desc": "위험 조합이 이미 존재할 때 사후에 찾아내어 점검하는 통제다. 예: 위험 권한 보유자의 벤더마스터 생성·송장 전기 내역을 주기적으로 확인한다.",
  "area": "grc",
  "items": [],
  "terms": [
   "preventive-control",
   "sod",
   "mitigating-control"
  ]
 },
 {
  "id": "firefighter",
  "kr": "파이어파이터",
  "en": "Firefighter",
  "abbr": "",
  "desc": "긴급 상황에 한시적으로 부여하는 강력한 권한이다. 사용 내역이 모두 기록되어 감사 추적이 가능하다.",
  "area": "grc",
  "items": [],
  "terms": [
   "ara",
   "arm"
  ]
 },
 {
  "id": "master-role",
  "kr": "마스터 역할",
  "en": "Master Role",
  "abbr": "",
  "desc": "여러 회사코드에 공통으로 쓸 권한의 원본이 되는 역할이다. 조직값은 비워 두고 템플릿으로 사용한다.",
  "area": "grc",
  "items": [],
  "terms": [
   "derived-role",
   "business-role"
  ]
 },
 {
  "id": "derived-role",
  "kr": "파생 역할",
  "en": "Derived Role",
  "abbr": "",
  "desc": "마스터 역할을 복사해 회사코드 등 조직값을 채워 만든 실제 사용 역할이다. 마스터의 권한 변경분을 버튼 하나로 전파받을 수 있다.",
  "area": "grc",
  "items": [],
  "terms": [
   "master-role",
   "business-role"
  ]
 },
 {
  "id": "business-role",
  "kr": "비즈니스 역할",
  "en": "Business Role",
  "abbr": "",
  "desc": "기술적인 단일 역할들을 업무 관점의 논리적인 하나로 묶은 역할이다. 사용자가 기술 역할명을 몰라도 업무 단위로 권한을 요청할 수 있다.",
  "area": "grc",
  "items": [],
  "terms": [
   "master-role",
   "derived-role",
   "role-certification"
  ],
  "menus": [
   "PFCG"
  ]
 },
 {
  "id": "role-certification",
  "kr": "역할 인증",
  "en": "Role Certification",
  "abbr": "",
  "desc": "역할 소유자에게 담당 역할을 주기적으로 재확인하게 하는 워크플로 기반 점검이다. 불필요한 권한이 쌓이는 것을 막는다.",
  "area": "grc",
  "items": [],
  "terms": [
   "uar",
   "business-role",
   "arm"
  ]
 },
 {
  "id": "uar",
  "kr": "UAR",
  "en": "User Access Review",
  "abbr": "UAR",
  "desc": "사용자가 가진 역할이 지금도 정당한지 주기적으로 확인하는 워크플로 기반 검토다.",
  "area": "grc",
  "items": [],
  "terms": [
   "role-certification",
   "arm"
  ]
 },
 {
  "id": "hr-trigger",
  "kr": "HR 트리거",
  "en": "HR Trigger",
  "abbr": "",
  "desc": "입사·퇴사·부서 이동 같은 인사 이벤트를 권한 요청의 출발점으로 쓰는 연동 방식이다. SuccessFactors 같은 HR 시스템과 연결해 프로비저닝 수작업을 줄인다.",
  "area": "grc",
  "items": [],
  "terms": [
   "arm"
  ]
 },
 {
  "id": "ml-periodic-price",
  "kr": "주기적 단가",
  "en": "Periodic Unit Price",
  "abbr": "",
  "desc": "ML 실제원가계산 런에서 계산되는 자재의 진짜 단가. 누적 재고의 표준원가에 해당 기간의 가격·환율 차이를 더해 구한다. 다음 기간 재고 재평가의 기준이 된다.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "ml-single-level",
   "ml-multilevel"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-single-level",
  "kr": "단일수준 가격결정",
  "en": "Single-Level Price Determination",
  "abbr": "",
  "desc": "자재 자체 수준에서 발생한 가격·환율 차이만으로 실제원가를 계산하는 단계. 하위 자재의 영향은 반영하지 않는다. CKMLCP 3단계.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "ml-multilevel",
   "ml-periodic-price"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-multilevel",
  "kr": "다수준 가격결정",
  "en": "Multilevel Price Determination",
  "abbr": "",
  "desc": "하위 자재의 차이를 그것을 소비한 상위 자재에 비례 배분하는 단계. 순서 결정 단계에서 정한 제조 수준 계층을 따라 BOM을 거슬러 올라가며 차이를 안분한다. CKMLCP 4단계.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "ml-single-level",
   "ml-actual-bom",
   "ml-periodic-price"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-consumption-revaluation",
  "kr": "소비재평가",
  "en": "Revaluation of Consumption",
  "abbr": "",
  "desc": "코스트센터·WBS·매출원가 같은 비자재 입고처로 소비된 자재의 차이를 해당 처에 비례 배분하는 절차. CKMLCP 5단계이며, 켜면 FI 계정에도 다시 반영된다.",
  "area": "co",
  "items": [
   "ml-consumption-cc-cf"
  ],
  "terms": [
   "ml-movement-group"
  ]
 },
 {
  "id": "ml-wip-revaluation",
  "kr": "WIP 재평가",
  "en": "WIP Revaluation",
  "abbr": "",
  "desc": "아직 끝나지 않은 생산오더에서 소비된 자재의 차이를 재공품 계정에 배분하는 절차. DLV(납품)·TECO(기술적 완료) 상태가 아닌 오더가 대상이다. CKMLCP 6단계.",
  "area": "co",
  "items": [
   "ml-wip-revaluation"
  ],
  "terms": [
   "ml-consumption-revaluation"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-actual-bom",
  "kr": "실제 BOM",
  "en": "Actual BOM",
  "abbr": "",
  "desc": "표준 BOM이 아니라 해당 기간에 실제로 투입된 자재·활동 수량 구조. CKMLQS 리포트로 조회하며, 다수준 가격결정이 어떤 투입 구조로 실제원가를 계산했는지 보여준다.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "ml-multilevel"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-price-control",
  "kr": "가격통제(S/V)",
  "en": "Price Control",
  "abbr": "",
  "desc": "자재의 재고 평가 방식을 나타내는 구분. S는 표준원가, V는 이동평균가를 뜻한다. ML 사후마감에서 재고 재평가를 선택하면 마감 기간의 가격통제가 S에서 V로 전환된다.",
  "area": "co",
  "items": [
   "ml-price-marking"
  ],
  "terms": [
   "ml-periodic-price",
   "ml-parallel-valuation"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-movement-group",
  "kr": "이동유형그룹",
  "en": "Movement Type Group",
  "abbr": "",
  "desc": "이동유형마다 소비재평가 방식을 묶어 지정하는 그룹. 차이가 계정별로만(CC) 재평가되는지, 계정+원가대상별로(CF) 재평가되는지를 이동유형 단위로 정한다.",
  "area": "co",
  "items": [
   "ml-consumption-cc-cf"
  ],
  "terms": [
   "ml-consumption-revaluation"
  ]
 },
 {
  "id": "ml-post-closing",
  "kr": "사후마감",
  "en": "Postclosing",
  "abbr": "",
  "desc": "CKMLCP 실제원가계산 런의 마지막 전기 단계. 앞 단계들의 계산 결과를 총계정원장에 전기하고 자재 상태를 '마감 입력 완료'로 바꾼다. 이후 해당 기간의 재고 전기는 막힌다.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "ml-periodic-price"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "ml-parallel-valuation",
  "kr": "병렬 평가",
  "en": "Parallel Valuation",
  "abbr": "",
  "desc": "하나의 재고를 법적 평가(회사코드 통화)와 그룹 평가(그룹 통화) 등 여러 관점으로 병행해 평가하는 방식. ML이 있어야 가능하며, S/4HANA에서는 ML이 필수라 기본 전제가 된다.",
  "area": "co",
  "items": [
   "ml-parallel-valuation"
  ],
  "terms": [
   "ml-price-control"
  ],
  "menus": [
   "FAGL_FCV",
   "MR22",
   "KSU5"
  ]
 },
 {
  "id": "coc",
  "kr": "소비재평가 지정계정",
  "en": "Designated Account for Consumption Revaluation",
  "abbr": "COC",
  "desc": "소비재평가 단계에서 가격차이를 오리지날 계정이 아니라 여기서 지정한 계정으로 강제 전송하고 싶을 때 쓰는 OBYC 자동전표 키. 이동유형그룹(CC/CF) 설정과 함께 사용한다.",
  "area": "co",
  "items": [
   "ml-consumption-cc-cf"
  ],
  "terms": [
   "consumption-revaluation",
   "ml-consumption-revaluation",
   "ml-movement-group",
   "lkw"
  ]
 },
 {
  "id": "lkw",
  "kr": "미재평가 발생계정",
  "en": "Accrual Account for Non-Revaluated Stock",
  "abbr": "LKW",
  "desc": "ML 사후마감(실제원가계산 마감) 시 재고 재평가를 선택하지 않으면, 기간 차이가 재고가 아닌 이 발생(Accrual) 계정으로 롤링되는 OBYC 자동전표 키.",
  "area": "co",
  "items": [
   "ml-ckmlcp-steps"
  ],
  "terms": [
   "coc",
   "ml-periodic-price",
   "ml-post-closing"
  ],
  "menus": [
   "CKMLCP"
  ]
 },
 {
  "id": "lease-liability",
  "kr": "리스부채",
  "en": "Lease Liability",
  "abbr": "",
  "desc": "리스 기간 동안 지급할 리스료를 현재가치로 환산해 계상한 부채. 보증 예상 금액이 변동되면 주기적으로 재검토해 사용권자산과 함께 조정한다.",
  "area": "aa",
  "items": [
   "lease-recognition"
  ],
  "terms": [
   "guaranteed-residual-value",
   "right-of-use-asset"
  ]
 },
 {
  "id": "guaranteed-residual-value",
  "kr": "보증잔존가치",
  "en": "Guaranteed Residual Value",
  "abbr": "",
  "desc": "리스 종료 시점 자산의 잔존가치 중 리스이용자가 보증한 금액. 리스부채 측정에는 포함되지만, 사용권자산의 감가상각비를 계산할 때는 차감하지 않는다.",
  "area": "aa",
  "items": [
   "lease-recognition"
  ],
  "terms": [
   "lease-liability",
   "right-of-use-asset"
  ]
 },
 {
  "id": "bp-relcat",
  "kr": "BP 관계 카테고리",
  "en": "BP Relationship Category",
  "abbr": "",
  "desc": "Business Partner 사이의 관계(예: 연락처 담당자, 본사-지사)를 구분하는 카테고리. 커스텀 관계 카테고리를 만들면 CVI를 통해 고객·공급처처 마스터의 연락처(KNVK) 등으로 동기화되는 지점에 영향을 준다.",
  "area": "etc",
  "items": [
   "tmp-bp-relcat"
  ],
  "terms": [
   "bp-role-category",
   "cvi-mapping"
  ]
 },
 {
  "id": "cvi-mapping",
  "kr": "CVI 매핑",
  "en": "CVI Mapping",
  "abbr": "",
  "desc": "BP의 관계·역할 정보가 고객·공급처처 마스터의 어떤 테이블·필드로 넘어가는지를 정하는 매핑. 예: BP의 연락처 관계 유형(rel_type_contact)은 KNVK(거래처처 연락처)로 매핑된다.",
  "area": "etc",
  "items": [
   "tmp-cvi-sync"
  ],
  "terms": [
   "cvi",
   "bp-relcat"
  ]
 },
 {
  "id": "mass-doc",
  "kr": "대량전표",
  "en": "Mass Document Upload",
  "abbr": "",
  "desc": "많은 전표를 파일 형태로 만들어 일괄 전기하는 방식. 온라인몰의 일일 매출·수금 정산 내역을 SAP에 반영할 때 쓴다. 오류가 나면 오류내역을 검토·수정하고 다시 올린다.",
  "area": "etc",
  "items": [
   "etc-mass-clearing"
  ],
  "terms": [
   "daily-settlement"
  ],
  "menus": [
   "F-04",
   "FBRA",
   "F-30",
   "F-51",
   "F.13"
  ]
 },
 {
  "id": "return-fault",
  "kr": "귀책판정",
  "en": "Return Fault Determination",
  "abbr": "",
  "desc": "반품 사유의 책임 소재(고객 변심·상품 불량·협력업체·물류 등)를 판정하는 절차. 판정 결과에 따라 환불 처리와 재고 이동 방향이 갈린다.",
  "area": "etc",
  "items": [],
  "terms": [
   "daily-settlement"
  ]
 },
 {
  "id": "daily-settlement",
  "kr": "일일 정산",
  "en": "Daily Settlement",
  "abbr": "",
  "desc": "하루 동안의 매출·수금 내역을 모아 입금내역 확인→정산내역 조회→대량전표 파일 생성→미수금 반제→회계전표 제출·승인 순서로 마감하는 일일 루틴.",
  "area": "etc",
  "items": [
   "etc-mass-clearing"
  ],
  "terms": [
   "mass-doc",
   "return-fault",
   "pg-settle"
  ],
  "menus": [
   "F-04",
   "FBRA",
   "F-30",
   "F-51",
   "F.13"
  ]
 },
 {
  "id": "pg-settle",
  "kr": "PG정산",
  "en": "PG Settlement",
  "abbr": "PG",
  "desc": "PG(결제대행사)사의 정산내역을 확인하고 정산금액을 확정한 뒤 정산전표를 발행해 회계에 반영하는 처리. 자사몰 일일 정산의 한 축이다.",
  "area": "etc",
  "items": [],
  "terms": [
   "daily-settlement",
   "tax-invoice-issue"
  ]
 },
 {
  "id": "tax-invoice-issue",
  "kr": "세금계산서 발행",
  "en": "Tax Invoice Issuance",
  "abbr": "",
  "desc": "주문·출고 내역을 점검하고 발행금액을 확인한 뒤 세금계산서를 발행하는 절차. 미발행건을 점검하는 단계가 별도로 있다.",
  "area": "etc",
  "items": [],
  "terms": [
   "pg-settle",
   "daily-settlement"
  ]
 },
 {
  "id": "investment-program",
  "kr": "투자 프로그램",
  "en": "Investment Program",
  "abbr": "",
  "desc": "연간 투자 계획을 계층 구조(최대 99레벨)로 묶어 관리하는 투자관리 최상위 마스터. 프로그램 정의·구조·위치로 구성된다.",
  "area": "etc",
  "items": [
   "im-invest-program"
  ],
  "terms": [
   "investment-measure",
   "appropriation-request",
   "availability-control"
  ]
 },
 {
  "id": "appropriation-request",
  "kr": "지출요청",
  "en": "Appropriation Request",
  "abbr": "",
  "desc": "투자 계획·의사결정 단계에서 원하는 투자나 개발 아이디어를 금액과 함께 등록하는 문서. 수익성 분석과 승인 절차를 거친 뒤 투자 프로그램에 편입된다.",
  "area": "etc",
  "items": [
   "im-invest-program"
  ],
  "terms": [
   "investment-program",
   "investment-measure"
  ]
 },
 {
  "id": "investment-measure",
  "kr": "조치",
  "en": "Investment Measure",
  "abbr": "",
  "desc": "투자를 실제로 집행하는 단위. 내부오더·설비오더·프로젝트의 WBS 요소가 될 수 있으며, 비용이 모였다가 자산이나 코스트센터로 정산된다.",
  "area": "etc",
  "items": [
   "im-invest-program",
   "co-auc-settle"
  ],
  "terms": [
   "investment-program",
   "appropriation-request",
   "auc"
  ],
  "menus": [
   "AIAB",
   "AIBU"
  ]
 },
 {
  "id": "availability-control",
  "kr": "가용성 통제",
  "en": "Availability Control",
  "abbr": "",
  "desc": "조치에 예산을 초과해 전기하지 못하도록 막는 통제. 가용 자금을 넘어서는 발주·전표 입력을 시스템이 차단한다.",
  "area": "etc",
  "items": [
   "im-invest-program"
  ],
  "terms": [
   "investment-program",
   "approval-year"
  ]
 },
 {
  "id": "approval-year",
  "kr": "승인 연도",
  "en": "Approval Year",
  "abbr": "",
  "desc": "투자 프로그램에 들어 있는 값이 승인된 회계연도. 반드시 그 해에만 쓰는 값이라는 뜻은 아니다.",
  "area": "etc",
  "items": [
   "im-invest-program"
  ],
  "terms": [
   "availability-control",
   "investment-program"
  ]
 },
 {
  "id": "auc",
  "kr": "건설중인자산",
  "en": "Assets Under Construction",
  "abbr": "AUC",
  "desc": "아직 준공되지 않은 건설·제작 중인 자산의 대차대조표 항목. 자본화 대상 비용이 먼저 모였다가 준공 시 본자산으로 대체된다.",
  "area": "etc",
  "items": [
   "co-auc-settle"
  ],
  "terms": [
   "investment-measure",
   "depreciation-chart"
  ],
  "menus": [
   "AIAB",
   "AIBU"
  ]
 },
 {
  "id": "depreciation-chart",
  "kr": "감가상각 차트",
  "en": "Chart of Depreciation",
  "abbr": "",
  "desc": "국가별로 장부·세무·관리회계 등 목적에 맞는 감가상각 방법을 모아 놓은 설정. 자산이 내용연수에 들어가면 이 차트 기준으로 상각한다.",
  "area": "etc",
  "items": [
   "co-auc-settle"
  ],
  "terms": [
   "auc"
  ],
  "menus": [
   "AIAB",
   "AIBU"
  ]
 },
 {
  "id": "business-partner-role",
  "kr": "BP 역할",
  "en": "Business Partner Role",
  "abbr": "",
  "desc": "대화상자에서 어떤 기능을 쓸지 지정하기 위해 비즈니스 파트너에게 할당하는 역할. 6자리 영숫자 키로 정의한다. 옛 ECC의 고객·공급처 계정그룹과 비슷한 자리이고, 역할에는 유효기간을 둘 수 있다.",
  "area": "etc",
  "items": [
   "tmp-cvi-sync",
   "tmp-bp-relcat"
  ],
  "terms": [
   "bp-role-category",
   "cvi",
   "bp-relcat"
  ]
 },
 {
  "id": "bp-role-category",
  "kr": "역할 범주",
  "en": "Role Category",
  "abbr": "",
  "desc": "BP 역할들을 묶는 상위 분류. 역할과 1:n 관계이며, 프로그래밍에서 하나의 역할만 읽히도록 표준 역할을 지정할 수 있다. BUT100 테이블(전달클래스 E)에 저장된다.",
  "area": "etc",
  "items": [
   "tmp-bp-relcat"
  ],
  "terms": [
   "bp-relcat",
   "bp-role-grouping",
   "bp-role-exclusion-group"
  ]
 },
 {
  "id": "business-data-toolset",
  "kr": "BDT",
  "en": "Business Data Toolset",
  "abbr": "BDT",
  "desc": "비즈니스 파트너 화면을 제어하는 도구. 선택된 역할에 따라 대화상자에 표시될 BP 데이터를 정의하는 데 쓰인다.",
  "area": "etc",
  "items": [
   "tmp-cvi-sync"
  ],
  "terms": [
   "business-partner-role",
   "bp-role-category"
  ]
 },
 {
  "id": "bp-role-grouping",
  "kr": "BP 역할 그룹화",
  "en": "BP Role Grouping",
  "abbr": "",
  "desc": "대화상자에서 한 번에 선택할 수 있도록 여러 BP 역할을 함께 묶는 설정. 역할 제외 그룹에 든 두 역할은 같은 그룹에 속할 수 없다.",
  "area": "etc",
  "items": [],
  "terms": [
   "bp-role-category",
   "bp-role-exclusion-group"
  ]
 },
 {
  "id": "bp-role-exclusion-group",
  "kr": "역할 제외 그룹",
  "en": "BP Role Exclusion Group",
  "abbr": "",
  "desc": "한 BP가 동시에 수행하면 안 되는 역할들을 묶는 설정. 각 역할은 하나의 제외 그룹에만 속할 수 있고, 그룹 안에서 허용된 역할 전환(순서)을 정의한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "bp-role-category",
   "bp-role-grouping"
  ]
 },
 {
  "id": "simplification-item",
  "kr": "단순화 항목",
  "en": "Simplification Item",
  "abbr": "",
  "desc": "ECC→S/4HANA 전환 시 바뀌거나 없어지는 기능 목록의 한 건. 준비 상태 확인 보고서에서 점검한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "readiness-check"
  ]
 },
 {
  "id": "readiness-check",
  "kr": "준비 상태 확인",
  "en": "Readiness Check",
  "abbr": "",
  "desc": "시스템이 S/4HANA 전환을 받을 준비가 됐는지 점검하는 보고서. SE38에서 /SDF/RC_START_CHECK를 실행한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "simplification-item",
   "sum-upgrade",
   "cutover"
  ]
 },
 {
  "id": "sum-upgrade",
  "kr": "SUM",
  "en": "Software Update Manager",
  "abbr": "SUM",
  "desc": "릴리스 업그레이드·향상 패키지·지원 패키지 스택 적용에 쓰는 소프트웨어 업그레이드 관리자.",
  "area": "etc",
  "items": [],
  "terms": [
   "readiness-check",
   "cutover"
  ]
 },
 {
  "id": "cutover",
  "kr": "컷오버",
  "en": "Cutover",
  "abbr": "",
  "desc": "테스트 시스템을 끄고 프로덕션으로 본전환하는 작업. SIT·UAT 승인 뒤 일정에 따라 수행한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "sum-upgrade",
   "sit-uat",
   "readiness-check"
  ]
 },
 {
  "id": "sit-uat",
  "kr": "SIT·UAT",
  "en": "System Integration Testing / User Acceptance Testing",
  "abbr": "SIT·UAT",
  "desc": "시스템 통합 테스트와 사용자 인수 테스트. 두 승인이 떨어져야 컷오버 계획을 시작할 수 있다.",
  "area": "etc",
  "items": [],
  "terms": [
   "cutover"
  ]
 },
 {
  "id": "sap-activate",
  "kr": "SAP Activate",
  "en": "SAP Activate",
  "abbr": "",
  "desc": "S/4HANA 구축용 SAP 공식 방법론. Discover·Prepare·Explore·Realize·Deploy and Run 6단계로 구성된다.",
  "area": "etc",
  "items": [],
  "terms": [
   "fit-to-standard",
   "explore-phase",
   "realize-phase",
   "deploy-run-phase"
  ]
 },
 {
  "id": "fit-to-standard",
  "kr": "Fit-to-Standard",
  "en": "Fit-to-Standard",
  "abbr": "",
  "desc": "표준 프로세스에 우리 업무를 맞추는 분석 방식. Explore 단계에서 수행하며, Public에서는 필수다.",
  "area": "etc",
  "items": [],
  "terms": [
   "sap-activate",
   "explore-phase"
  ]
 },
 {
  "id": "explore-phase",
  "kr": "Explore 단계",
  "en": "Explore Phase",
  "abbr": "",
  "desc": "SAP Activate의 세 번째 단계. 표준 프로세스를 보여주며 Fit-to-Standard 분석으로 갭을 확정한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "sap-activate",
   "fit-to-standard",
   "realize-phase"
  ]
 },
 {
  "id": "realize-phase",
  "kr": "Realize 단계",
  "en": "Realize Phase",
  "abbr": "",
  "desc": "SAP Activate의 네 번째 단계. 솔루션 구성·레거시 데이터 이관·통합·확장 개발·테스트를 수행한다.",
  "area": "etc",
  "items": [],
  "terms": [
   "sap-activate",
   "explore-phase",
   "deploy-run-phase"
  ]
 },
 {
  "id": "deploy-run-phase",
  "kr": "Deploy and Run 단계",
  "en": "Deploy and Run Phases",
  "abbr": "",
  "desc": "SAP Activate의 마지막 단계들. 최종 사용자 교육과 본가동을 거쳐 분기 릴리스로 지속 혁신을 이어간다.",
  "area": "etc",
  "items": [],
  "terms": [
   "sap-activate",
   "realize-phase"
  ]
 },
 {
  "id": "co-area-currency",
  "kr": "관리회계 영역 통화",
  "en": "Controlling Area Currency",
  "abbr": "",
  "desc": "관리회계 영역의 기준 통화다. 원가와 수익을 관리회계 영역 단위로 집계할 때 이 통화로 금액을 본다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document-currency",
   "local-currency",
   "group-currency"
  ]
 },
 {
  "id": "hard-currency",
  "kr": "경화",
  "en": "Hard Currency",
  "abbr": "",
  "desc": "가치가 안정적인 강한 통화다. 원장에서 경화를 별도 통화 유형으로 두면, 현지통화와 별개로 경화 기준 금액을 관리할 수 있다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document-currency",
   "local-currency",
   "group-currency"
  ]
 },
 {
  "id": "index-currency",
  "kr": "지수 기준 통화",
  "en": "Index-Based Currency",
  "abbr": "",
  "desc": "지수에 연동해 금액을 보는 통화 유형이다. 지수 기준으로 금액을 다시 보는 경우에 쓴다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document-currency",
   "local-currency",
   "group-currency"
  ]
 },
 {
  "id": "global-company-currency",
  "kr": "글로벌 회사 통화",
  "en": "Global Company Currency",
  "abbr": "",
  "desc": "전 그룹에서 공통으로 쓰는 회사 통화다. 여러 회사코드의 금액을 하나의 통화로 모아 볼 때 기준이 된다.",
  "area": "gl",
  "items": [],
  "terms": [
   "document-currency",
   "local-currency",
   "group-currency"
  ]
 },
 {
  "id": "financial-assets",
  "kr": "금융자산",
  "en": "Financial Assets",
  "abbr": "",
  "desc": "IFRS 9 기준 금융자산. 상각후원가(AC)·기타포괄손익 공정가치(FVOCI)·당기손익 공정가치(FVPL)로 측정 범주를 나누고, 유효이자율법으로 상각한다. 차입원가 자본화·코딩블록 확장과 FI 접점이 있다.",
  "area": "bank",
  "items": [],
  "terms": [
   "intercompany-loan",
   "equity-method"
  ]
 },
 {
  "id": "intercompany-loan",
  "kr": "사내차입금",
  "en": "Intercompany Loan",
  "abbr": "",
  "desc": "그룹 안에서 법인끼리 돈을 빌려주는 일이다. 은행 차입이 아니라 본사가 자회사에, 자회사가 본사에 빌려주는 것이다. 빌려주는 쪽(대여자)은 차변 관계사 대여금(자산) / 대변 보통예금, 빌리는 쪽(차입자)은 차변 보통예금 / 대변 관계사 차입금(부채) 전표가 잡힌다. 둘 다 거래처 회사(Trading Partner)를 달아야 연결할 때 잡힌다. 관리 방법은 TRM 대여 거래·사내 은행(In-House Cash)·Public 수기 처리로 나뉜다. 같은 회사코드 안의 본점-지점 대여는 본지점 계정으로 정리하는 별개 갈래다.",
  "area": "bank",
  "items": [],
  "terms": [
   "intercompany-interest",
   "intercompany",
   "financial-assets",
   "treasury-management",
   "head-office-branch-account"
  ]
 },
 {
  "id": "intercompany-interest",
  "kr": "사내이자",
  "en": "Intercompany Interest",
  "abbr": "",
  "desc": "사내차입금에 붙는 이자다. 대여자는 이자수익, 차입자는 이자비용으로 기간에 나눠 잡는다. 이자율은 이전가격(정상가격) 문제라 시장 수준인지 근거를 남겨야 한다. 연결할 때는 대여금·차입금·이자를 상계 제거한다(대여자의 채권 = 차입자의 채무). 외화 대여금은 기말 환율로 재평가한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "intercompany-loan",
   "intercompany-price",
   "intercompany"
  ]
 },
 {
  "id": "head-office-branch-account",
  "kr": "본지점계정",
  "en": "Head Office-Branch Account",
  "abbr": "",
  "desc": "같은 회사코드 안의 본점-지점 거래를 정리하는 거울 계정이다. 본점이 지점에 운영자금을 대여하면 본점 장부에는 지점계정(받을 돈·자산), 지점 장부에는 본점계정(갚을 돈·부채)이 같은 금액으로 잡힌다. 회사 간 거래가 아니라 같은 법인 안의 사업장 간 거래라 연결 상계 제거 대상이 아니다. 지점 거래처(BP)의 본점 필드에 본점 BP번호를 매핑해 두면 지점 전표가 본점 계정으로 자동 전기되기도 한다. 거래처 마스터의 지점계정·본점계정과는 다른 갈래다.",
  "area": "gl",
  "items": [],
  "terms": [
   "intercompany-loan",
   "company-code",
   "branch-account",
   "head-office-account"
  ]
 },
 {
  "id": "branch-account",
  "kr": "지점계정",
  "en": "Branch Account",
  "abbr": "",
  "desc": "거래처 마스터(BP)에서 본점계정에 연결된 지점의 계정이다. 지점계정으로 입력한 구매요청서·배달증명서·송장이 본점 계정으로 전기된다. 물건 받는 곳은 지점, 돈 받는·내는 곳은 본점이다. 모든 지점계정은 반드시 본점계정에 연결돼야 하고, 둘 다 같은 회사코드여야 한다. G/L 거울 계정인 본지점계정과는 다른 갈래다.",
  "area": "ap",
  "items": [],
  "terms": [
   "head-office-account",
   "head-office-branch-account",
   "business-partner"
  ]
 },
 {
  "id": "head-office-account",
  "kr": "본점계정",
  "en": "Head Office Account",
  "abbr": "",
  "desc": "거래처 마스터(BP)에서 지점계정들을 거느리는 본점의 계정이다. 돈은 본점 계정에서 나가고, 지점계정으로 입력한 문서도 본점 계정으로 전기된다. 본점 계정 조회 시 sort key 004로 지점별 정렬이 된다. G/L 거울 계정인 본지점계정과는 다른 갈래다.",
  "area": "ap",
  "items": [],
  "terms": [
   "branch-account",
   "head-office-branch-account",
   "business-partner"
  ]
 },
 {
  "id": "complex-posting",
  "kr": "Complex Posting",
  "en": "Complex Posting",
  "abbr": "",
  "desc": "퍼블릭 시스템에서 전기키 입력 화면이 제한적인 전표 입력 방식이다. 업그레이드가 거듭될수록 전기키를 활용한 전표 처리 케이스는 줄어드는 추세다.",
  "area": "gl",
  "items": [],
  "terms": []
 },
 {
  "id": "cash-account",
  "kr": "Cash Account",
  "en": "Cash Account",
  "abbr": "",
  "desc": "하나의 G/L 계정에 여러 하우스뱅크 계좌를 관리해 계좌 수를 줄이는 은행 조정 계정 개념이다.",
  "area": "bank",
  "items": [],
  "terms": []
 },
 {
  "id": "wbs-element",
  "kr": "WBS 요소",
  "en": "WBS Element",
  "abbr": "WBS",
  "desc": "프로젝트별 비용을 모으는 단위다. 전표가 칠 때 계정지정에 WBS 요소가 들어가고, ACDOCA에도 같이 기록된다. 계획 요소·계정지정 요소·청구 요소로 역할이 나뉜다. 정산(CJ88)으로 모인 비용을 자산·코스트센터·수익성 분석으로 넘긴다.",
  "area": "co",
  "items": [],
  "terms": [
   "internal-order",
   "availability-control"
  ]
 },
 {
  "id": "commitment",
  "kr": "약정",
  "en": "Commitment",
  "abbr": "",
  "desc": "발주·구매요청이 생기면 예산에서 먼저 빼 두는 금액이다. 송장이 들어오면 약정이 풀리고 실제 비용이 잡힌다. 예산을 먼저 차감해 초과 집행을 막는 FM의 기본 동작이다.",
  "area": "co",
  "items": [],
  "terms": [
   "availability-control",
   "funds-management-area"
  ]
 },
 {
  "id": "own-promissory-note",
  "kr": "자수어음",
  "en": "Own Promissory Note",
  "abbr": "",
  "desc": "우리 회사가 발행인으로 쓴 어음. 우리 장부에서는 지급어음(부채)이 된다. 만기가 되면 어음 금액을 지급해야 한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "third-party-promissory-note",
   "electronic-promissory-note"
  ]
 },
 {
  "id": "third-party-promissory-note",
  "kr": "타수어음",
  "en": "Third-Party Promissory Note",
  "abbr": "",
  "desc": "거래처가 발행인으로 써서 우리에게 준 어음. 우리 장부에서는 받을어음(자산)이 된다. 타수어음을 받으면 배서인(어음을 넘겨준 사람)이 누구인지도 함께 관리한다.",
  "area": "bank",
  "items": [],
  "terms": [
   "own-promissory-note",
   "electronic-promissory-note"
  ]
 },
 {
  "id": "electronic-promissory-note",
  "kr": "전자어음",
  "en": "Electronic Promissory Note",
  "abbr": "",
  "desc": "기업 간 거래에서 쓰는 전자어음. 「전자어음의 발행 및 유통에 관한 법률」에 따라 외부감사 대상 법인 등 일정 요건의 법인은 종이 어음이 아니라 금융결제원 전자어음 시스템(U-Note)으로만 어음을 발행해야 한다. 만기는 발행일부터 1년을 넘길 수 없고, 배서는 20회까지만 된다.",
  "area": "bank",
  "items": [],
  "terms": [
   "own-promissory-note",
   "third-party-promissory-note"
  ]
 },
 {
  "id": "bank-clearing-account",
  "kr": "은행대사 청산계정",
  "en": "Bank Clearing Account",
  "abbr": "",
  "desc": "은행명세서 대사 때 입금·출금 금액이 잠시 거쳐 가는 청산계정이다. 명세서 금액이 먼저 청산계정에 잡히고, 미결항목과 대사가 끝나면 반제된다. 현장에서는 클리어링계정이라고도 부른다. 자산 회계의 기술적 상계계정과는 다른 자리다.",
  "area": "bank",
  "items": [],
  "terms": [
   "clearing-account",
   "technical-clearing-account"
  ]
 },
 {
  "id": "technical-clearing-account",
  "kr": "기술적 상계계정",
  "en": "Technical Clearing Account",
  "abbr": "",
  "desc": "고정자산 취득·처분 때 잠시 거쳐 가는 기술적 계정이다. 취득원가를 잠시 묶어 두었다가 자산으로 넘기는 자리로, 은행명세서 대사의 청산계정(클리어링계정)과는 다른 자리다. 현장에서는 기술적임시계정이라고도 부른다.",
  "area": "gl",
  "items": [],
  "terms": [
   "clearing-account",
   "bank-clearing-account"
  ]
 },
 {
  "id": "fair-value",
  "kr": "공정가치",
  "en": "Fair Value",
  "abbr": "",
  "desc": "측정일에 시장참여자 사이의 정상거래에서 자산을 매도할 때 받거나 부채를 이전할 때 지급하게 될 가격(유출가격)이다. 기업이 보유하려는 의도가 아니라 시장참여자가 가격을 정할 때 쓸 가정을 쓴다. 투자부동산 공정가치모형, 금융자산 FVOCI·FVPL, 자산손상의 회수가능액에서 같은 말을 쓰지만, 어느 기준서가 공정가치로 재라고 하는지는 항목마다 다르다.",
  "area": "gl",
  "items": [],
  "terms": [
   "financial-assets",
   "contract-asset-liability"
  ]
 },
 {
  "id": "provision",
  "kr": "충당부채",
  "en": "Provision",
  "abbr": "",
  "desc": "지출 시기와 금액이 불확실한 의무를 미리 부채로 잡는 것이다. 과거사건으로 현재의무가 있고, 자원 유출 가능성이 높으며, 금액을 신뢰성 있게 추정할 수 있을 때만 인식한다(기업회계기준서 제1037호). 복구충당부채·퇴직급여충당금·리베이트 충당이 그 예다. 추정 금액은 보고기간 말마다 다시 검토해야 해서, 결산 때 대사표로 따로 챙긴다. 가능성이 낮거나 추정할 수 없으면 부채로 잡지 않고 우발부채로 공시만 한다.",
  "area": "gl",
  "items": [
   "close",
   "payroll"
  ],
  "terms": [
   "accrual-engine",
   "contract-asset-liability"
  ]
 },
 {
  "id": "intangible-asset",
  "kr": "무형자산",
  "en": "Intangible Asset",
  "abbr": "",
  "desc": "물리적 실체는 없지만 식별할 수 있는 비화폐성자산이다. 소프트웨어·특허권·회원권처럼 형태 없는 권리가 그 예다. 미래경제적효익이 유입될 가능성이 높고 원가를 신뢰성 있게 측정할 수 있을 때만 자산으로 인식하며, 처음에는 원가로 측정한다(기업회계기준서 제1038호). 연구단계 지출은 비용으로, 개발단계 지출은 기술적 실현가능성 등 조건을 모두 제시할 수 있을 때만 자산으로 잡는다. SAP에서는 자산클래스로 구분해 상각하는데, 자산인지 비용인지 판단이 먼저다.",
  "area": "aa",
  "items": [],
  "terms": [
   "asset-class",
   "fair-value"
  ]
 },
 {
  "id": "goodwill",
  "kr": "영업권",
  "en": "Goodwill",
  "abbr": "",
  "desc": "사업결합에서 이전대가와 비지배지분의 합계가 식별할 수 있는 순자산의 공정가치를 넘는 초과분이다(기업회계기준서 제1103호). 개별 자산으로 식별할 수 없어 따로 떼어 팔 수 없고, 상각하지 않는 대신 손상검사로 장부금액이 회수가능한지 본다. 모자라면 식별·측정 절차를 재검토한 뒤에도 남는 금액을 염가매수차익으로 당기손익에 인식한다. 연결회계 투자자본상계에서 처음 만나는 자리다.",
  "area": "gl",
  "items": [],
  "terms": [
   "intangible-asset",
   "fair-value"
  ] },
 {
  "id": "expected-credit-loss",
  "kr": "기대신용손실",
  "en": "Expected Credit Loss",
  "abbr": "ECL",
  "desc": "아직 못 받게 된 돈이 아니라, 앞으로 생길 신용손실을 미리 잡는 금액이다. 한국에서는 기업회계기준서 제1109호 '금융상품'에 따라 손실충당금으로 인식하는데, 신용위험이 유의적으로 늘지 않았으면 12개월 기대신용손실을, 늘었으면 전체기간 기대신용손실을 잡는다. 유의적인 금융요소가 없는 매출채권은 항상 전체기간 기대신용손실로 측정한다. 결산 대손설정은 채권을 지우는 일이 아니라 이 충당금을 다시 재는 일이라, 독촉·반제와는 다른 자리에서 판단한다.",
  "area": "ar",
  "items": [
   "coll",
   "close"
  ],
  "terms": [
   "provision",
   "financial-assets"
  ]
 },
 {
  "id": "net-realizable-value",
  "kr": "순실현가능가치",
  "en": "Net Realizable Value",
  "abbr": "NRV",
  "desc": "순실현가능가치는 재고를 정상적으로 팔 때 받을 것으로 예상되는 금액에서 완성 비용과 판매 비용을 뺀 값이다. 재고자산은 취득원가와 순실현가능가치 중 낮은 금액으로 재며, 팔아도 원가를 못 건지는 재고는 결산에서 평가손실로 낮춰 잡는다. SAP에서는 자재원장 결산과 재고 평가가 이 판단을 전표로 옮기는 자리라, 단가가 맞아도 팔릴 가격이 낮으면 장부가 먼저 내려간다.",
  "area": "xmod",
  "items": [
   "close",
   "gr"
  ],
  "terms": [
   "inventory-accounting",
   "material-ledger"
  ]
 },
 {
  "id": "government-grant",
  "kr": "정부보조금",
  "en": "Government Grant",
  "abbr": "",
  "desc": "정부보조금은 조건을 충족하면 기업에 자원을 이전하는 정부지원이다. 한국에서는 기업회계기준서 제1020호에 따라 받은 날에 전액 수익으로 잡지 않고, 보조금으로 보전하려는 관련원가를 비용으로 인식하는 기간에 걸쳐 당기손익으로 인식한다. 자산관련보조금은 이연수익으로 표시하거나 자산 장부금액에서 차감해 표시한다. SAP에서는 보조금 자산의 상각과 이연수익 인식이 본자산과 어긋나지 않게 자산클래스와 계정결정을 먼저 정하는 일이 중요하다.",
  "area": "aa",
  "items": [
   "aa-acctdet",
   "close"
  ],
  "terms": [
   "asset-class",
   "depreciation-area"
  ]
 },
 {
  "id": "ai-driven",
  "kr": "AI-Driven 구축",
  "en": "AI-Driven Implementation",
  "abbr": "",
  "desc": "AI-Driven 구축은 spec 설계부터 구현·테스트까지를 AI와 함께 진행하는 구축 방식이다. 컨설턴트가 업무 규칙과 승인 경계를 정하고, AI는 spec 초안·코드·테스트 케이스·대사 검증을 맡아 한 사람이 설계에서 테스트까지 이어서 본다. 표준 밖 개발은 side-by-side로 빼서 클린코어를 지키고, 운영 반영·전기·지급·신고 제출은 담당자 승인 뒤에 한다.",
  "area": "etc",
  "items": [
   "journal",
   "close"
  ],
  "terms": [
   "ai-native",
   "approval-boundary",
   "joule"
  ]
 },
 {
  "id": "ai-native",
  "kr": "AI-Native 업무",
  "en": "AI-Native Process",
  "abbr": "",
  "desc": "AI-Native 업무는 표준 에이전트와 Joule이 업무 흐름 안에 들어와 제안까지 만들어 주는 형태다. 전표 제안, 미결항목 청산 제안, 발생조정 제안처럼 AI가 초안을 준비하고 담당자는 검토·승인·전기하는 자리로 옮겨간다. 제안이 바로 전기되는 것은 아니며, 스콥 아이템 활성화와 권한, 릴리스별 제공 범위를 먼저 확인한다.",
  "area": "etc",
  "items": [
   "journal",
   "coll",
   "close"
  ],
  "terms": [
   "ai-driven",
   "approval-boundary",
   "joule"
  ]
 },
 {
  "id": "approval-boundary",
  "kr": "승인 경계",
  "en": "Approval Boundary",
  "abbr": "",
  "desc": "승인 경계는 AI가 맡을 수 있는 일과 담당자가 승인해야 하는 일을 가르는 선이다. AI는 준비·제안·검증까지 맡고, 전기·지급·신고 제출·운영 반영처럼 장부와 돈이 움직이는 확정은 담당자가 승인한다. 경계는 기술이 아니라 승인에서 갈리며, 자동화 범위를 넓힐수록 어디서 멈추고 누가 승인하는지를 먼저 정해야 한다.",
  "area": "etc",
  "items": [
   "approve",
   "pay"
  ],
  "terms": [
   "ai-driven",
   "ai-native"
  ]
 },
 {
  "id": "joule",
  "kr": "Joule",
  "en": "SAP Joule",
  "abbr": "",
  "desc": "Joule은 SAP 업무 화면 안에서 대화로 조회하고 에이전트 제안을 받는 AI 도우미다. Journal Entry Agent의 전표 제안, Accounting Accruals Agent의 발생조정 제안, 미결항목 청산 제안이 Joule 안에서 시작된다. 제안은 Manage 앱에서 담당자가 검토한 뒤 전기하며, 사용하려면 Joule 연동과 스콥 아이템 활성화, 비즈니스 카탈로그 권한이 전제된다.",
  "area": "etc",
  "items": [
   "journal",
   "close",
   "coll"
  ],
  "terms": [
   "ai-native",
   "approval-boundary"
  ]
 },
 {
  "id": "bargain-purchase-gain",
  "kr": "염가매수차액",
  "en": "Bargain Purchase Gain",
  "abbr": "",
  "desc": "염가매수차액은 사업결합에서 이전대가와 비지배지분의 합계가 식별할 수 있는 순자산의 공정가치보다 적을 때 생기는 차액이다. 한국에서는 기업회계기준서 제1103호에 따라 식별과 측정 절차를 재검토한 뒤에도 남는 금액을 염가매수차익으로 당기손익에 인식한다. 영업권이 반대 방향의 차액이라, 연결 결산에서 투자자본상계와 함께 본다. 현장 기록은 3권 다이어리 5월 30일 절에 있다.",
  "area": "close",
  "items": [],
  "terms": [
   "goodwill",
   "consolidation"
  ]
 },
 {
  "id": "functional-currency",
  "kr": "기능통화",
  "en": "Functional Currency",
  "abbr": "",
  "desc": "기능통화는 영업활동이 이루어지는 주된 경제 환경의 통화다. 한국에서는 기업회계기준서 제1021호에 따라 판매가격과 원가에 주로 영향을 미치는 통화를 보고 정하고, 외화거래는 거래일 현물환율로 기록한 뒤 화폐성 외화항목은 보고기간말 마감환율로 다시 잰다. 재무제표를 보여주는 표시통화와 다를 수 있으며, SAP에서는 회사코드 현지통화가 이 자리에 가깝다. 현장 기록은 3권 다이어리 3월 9일 절에 있다.",
  "area": "gl",
  "items": [
   "gl-global-param"
  ],
  "terms": [
   "local-currency",
   "foreign-currency-valuation",
   "document-currency"
  ]
 },
 {
  "id": "presentation-currency",
  "kr": "표시통화",
  "en": "Presentation Currency",
  "abbr": "",
  "desc": "표시통화는 재무제표를 표시할 때 사용하는 통화다. 한국에서는 기업회계기준서 제1021호에 따라 어떤 통화로도 재무제표를 보고할 수 있고, 표시통화가 기능통화와 다르면 자산과 부채는 보고기간말 마감환율로, 수익과 비용은 거래일 환율로 환산하며 그 차이는 기타포괄손익으로 인식한다. SAP에서는 그룹통화가 이 자리에 가깝고, 회사코드 현지통화와 다르면 환산 차이가 어디에 쌓이는지 먼저 정해야 한다.",
  "area": "gl",
  "items": [
   "gl-global-param"
  ],
  "terms": [
   "functional-currency",
   "group-currency",
   "local-currency"
  ]
 },
 {
  "id": "borrowing-costs",
  "kr": "차입원가",
  "en": "Borrowing Costs",
  "abbr": "",
  "desc": "차입원가는 자금 차입과 관련해 생기는 이자와 기타 원가다. 한국에서는 기업회계기준서 제1023호에 따라 적격자산의 취득, 건설, 생산과 직접 관련된 차입원가는 자산 원가에 포함하고, 그 밖의 차입원가는 발생한 기간의 비용으로 인식한다. 건설중자산에 이자를 얹을지 비용으로 뺄지는 준공 전후가 아니라 적격자산인지와 자본화 개시, 중단, 종료 시점으로 가른다. 현장 기록은 3권 다이어리 2월 건설중자산 절에 있다.",
  "area": "aa",
  "items": [],
  "terms": [
   "auc",
   "government-grant"
  ]
 },
 {
  "id": "deferred-tax",
  "kr": "이연법인세",
  "en": "Deferred Tax",
  "abbr": "",
  "desc": "이연법인세는 자산이나 부채의 장부금액과 세무기준액 차이인 일시적차이에서 생기는 미래 법인세다. 한국에서는 기업회계기준서 제1012호에 따라 가산할 일시적차이는 이연법인세부채로, 차감할 일시적차이는 미래 과세소득이 생길 가능성이 높은 범위에서 이연법인세자산으로 잡는다. 회계상 비용과 세법상 손금의 시기가 어긋나면 당기 세금만으로는 설명이 안 돼, 결산 때 이 차이를 먼저 따진다. 현장 기록은 3권 다이어리 1월 법인세 절에 있다.",
  "area": "tax",
  "items": [
   "close"
  ],
  "terms": [
   "tax-code",
   "goodwill"
  ]
 },
 {
  "id": "contingent-liability",
  "kr": "우발부채",
  "en": "Contingent Liability",
  "abbr": "",
  "desc": "우발부채는 과거사건으로 생겼지만 아직 부채로 인식하지 않는 의무다. 한국에서는 기업회계기준서 제1037호에 따라 존재 여부가 불확실한 미래 사건에 달렸거나, 자원 유출 가능성이 높지 않거나, 금액을 신뢰성 있게 측정할 수 없으면 재무제표에 인식하지 않고 가능성이 희박하지 않을 때 공시한다. 가능성이 높아지면 그 기간에 충당부채로 인식하므로, 결산 때마다 소송 같은 건의 상태를 다시 평가해야 한다.",
  "area": "gl",
  "items": [
   "close"
  ],
  "terms": [
   "provision"
  ]
 }
];
