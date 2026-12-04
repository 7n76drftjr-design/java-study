const lessons = [
  {
    day:"DAY 01", title:"Javaの参照型と値渡し", category:"Java基礎", time:"10分",
    summary:"Javaは常に値渡し。オブジェクトを渡すときに何がコピーされるのかを整理する。",
    keywords:"参照型 値渡し プリミティブ String オブジェクト メソッド",
    sections:[
      {h:"1. Javaの引数はすべて値渡し",p:"Javaでは、メソッドに引数を渡すとき、必ず値がコピーされます。プリミティブ型なら数値などの値そのもの、参照型ならオブジェクトの場所を示す参照値がコピーされます。"},
      {h:"2. プリミティブ型の場合",p:"intなどでは値そのものがコピーされるため、メソッド内で変更しても呼び出し元の変数には影響しません。",code:"void change(int n) {\n    n = 100;\n}\n\nint value = 10;\nchange(value);\nSystem.out.println(value); // 10"},
      {h:"3. 参照型の場合",p:"参照値がコピーされるため、コピーされた参照を使って同じオブジェクトの中身を変更できます。ただし、メソッド内で引数に別のオブジェクトを代入しても、呼び出し元の参照先は変わりません。",code:"class User { String name; }\n\nvoid rename(User user) {\n    user.name = \"Taro\"; // 同じオブジェクトを変更\n}\n\nvoid replace(User user) {\n    user = new User(); // ローカル変数の参照先だけ変更\n}"},
      {h:"4. Webアプリでの実務イメージ",p:"ControllerからServiceへDTOやEntityを渡す場面でも、参照値が渡されています。Service側でDTOのフィールドを書き換えると、同じインスタンスを見ている呼び出し元にも変更が見えます。意図しないデータ変更を避けるため、どこでオブジェクトを変更するかを意識しましょう。"},
      {h:"よくある勘違い",p:"「参照型は参照渡し」は誤りです。Javaは参照型も値渡しです。コピーされる値がオブジェクトへの参照である、という点がポイントです。"}
    ],
    takeaway:"Javaはプリミティブ型も参照型も値渡し。参照型では「参照値のコピー」が渡されるため、同じオブジェクトの中身は変更できる。"
  },
  {
    day:"DAY 02", title:"staticとインスタンス変数", category:"Java基礎", time:"12分",
    summary:"クラスに属する値と、オブジェクトごとに持つ値の違い。SpringのSingleton Beanとの関係も解説。",
    keywords:"static インスタンス変数 クラス変数 Singleton Spring Bean DI",
    sections:[
      {h:"1. インスタンス変数とは",p:"インスタンス変数は、newで生成したオブジェクトごとに持つデータです。同じクラスから複数のオブジェクトを作っても、それぞれ別の値を保持できます。",code:"class User {\n    String name; // インスタンス変数\n}\n\nUser a = new User();\nUser b = new User();\na.name = \"Taro\";\nb.name = \"Hanako\";"},
      {h:"2. static変数とは",p:"static変数は、個々のオブジェクトではなくクラスに紐づく変数です。同じクラスのインスタンス間で共有されます。",code:"class Counter {\n    static int total = 0;\n    Counter() { total++; }\n}\n\nnew Counter();\nnew Counter();\nSystem.out.println(Counter.total); // 2"},
      {h:"3. 使い分けの考え方",p:"ユーザー名や申込内容のように、オブジェクトごとに異なる情報はインスタンス変数にします。全インスタンスで共通の定数や、クラス全体で共有する情報はstaticが候補です。共有状態をstaticで安易に持つと、テストや並行処理で問題になりやすいので注意します。"},
      {h:"4. SpringのSingleton Beanとの違い",p:"SpringのデフォルトBeanスコープはSingletonです。これはSpringコンテナ内でBeanインスタンスが基本的に1つ共有されるという意味で、staticとは別の仕組みです。Singleton Beanのインスタンス変数も共有されるため、リクエストごとの値をフィールドに保持すると、複数リクエスト間で値が混ざる危険があります。"},
      {h:"実務での注意点",p:"SpringのServiceにログインユーザーや申込データをインスタンスフィールドとして保存しないようにしましょう。リクエスト固有のデータはメソッド引数や適切なスコープのオブジェクトで扱います。"}
    ],
    takeaway:"staticはクラス単位で共有。Spring SingletonはコンテナがBeanインスタンスを共有する仕組み。どちらも共有状態の扱いに注意する。"
  },
  {
    day:"DAY 03", title:"例外処理（Exception）", category:"実務・Spring", time:"15分",
    summary:"try/catch、Checked・Unchecked、throw・throwsから、Spring APIのエラー処理まで。",
    keywords:"Exception try catch finally Checked Unchecked throw throws RuntimeException Spring RestControllerAdvice",
    sections:[
      {h:"1. 例外処理とは",p:"例外は、プログラムの実行中に通常の処理を続けられない状況が発生したことを表します。例外を適切に扱うことで、異常時の動作を制御し、原因を追跡しやすくできます。",code:"try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"計算できません\");\n} finally {\n    System.out.println(\"後処理\");\n}"},
      {h:"2. Checked ExceptionとUnchecked Exception",p:"Checked Exceptionはコンパイル時に処理または宣言が求められる例外です。代表例はIOExceptionです。Unchecked ExceptionはRuntimeExceptionとそのサブクラスで、NullPointerExceptionやIllegalArgumentExceptionなどがあります。"},
      {h:"3. throwとthrows",p:"throwは、その場所で例外を実際に投げる命令です。throwsは、メソッドが呼び出し元へ例外を送出する可能性を宣言します。",code:"void findUser(String id) throws IOException {\n    if (id == null) {\n        throw new IllegalArgumentException(\"id is required\");\n    }\n}"},
      {h:"4. SpringのAPIではどう使う？",p:"Serviceで業務上の異常を独自例外として表し、ControllerAdviceでHTTPレスポンスへ変換する構成がよく使われます。Controllerごとに同じcatch処理を書く必要がなくなり、エラー形式を統一できます。",code:"@RestControllerAdvice\npublic class ApiExceptionHandler {\n    @ExceptionHandler(UserNotFoundException.class)\n    public ResponseEntity<?> handle(UserNotFoundException e) {\n        return ResponseEntity.status(404)\n            .body(Map.of(\"message\", e.getMessage()));\n    }\n}"},
      {h:"5. try-with-resources",p:"ファイルやDB接続など、使い終わった後に閉じる必要があるリソースにはtry-with-resourcesを使います。AutoCloseableを実装したリソースを、処理終了時に自動でcloseできます。",code:"try (var reader = Files.newBufferedReader(path)) {\n    String line = reader.readLine();\n} // reader.close() が自動で呼ばれる"},
      {h:"実務での注意点",p:"例外をcatchしたのに何もせず握りつぶすのは避けます。ログには調査に必要な情報を残しつつ、パスワードやトークンなどの機密情報は出力しないようにします。また、想定外の例外まで一律に成功扱いにしないことも重要です。"}
    ],
    takeaway:"例外は異常を伝える仕組み。発生させる場所・受け取る場所・HTTPエラーに変換する場所を整理し、握りつぶさず適切に扱う。"
  }
,
  {
    day:"DAY 04", title:"コレクション（List・Set・Map）", category:"Java基礎", time:"15分",
    summary:"複数データを扱う基本。List・Set・Mapの違い、Generics、Spring APIでの使い分けを理解する。",
    keywords:"Collection List Set Map ArrayList HashSet HashMap Generics Spring API DTO",
    sections:[
      {h:"1. コレクションとは",p:"コレクションは、複数のデータをまとめて扱うための仕組みです。ユーザー一覧や商品一覧など、WebアプリではDBから取得した複数件のデータを扱う場面で頻繁に使います。"},
      {h:"2. List・Set・Mapの違い",p:"Listは順序を保って要素を管理し、重複も許可します。Setは重複を許可しません。Mapはキーと値をペアで管理し、キーを指定して値を取り出します。"},
      {h:"3. コードで比較する",p:"用途に応じてコレクションを選びます。Listは一覧、Setは重複排除、Mapはキーによる検索に向いています。",code:"List<String> names = new ArrayList<>();\nnames.add(\"田中\");\nnames.add(\"佐藤\");\n\nSet<String> uniqueNames = new HashSet<>();\nuniqueNames.add(\"田中\");\nuniqueNames.add(\"田中\"); // 重複は追加されない\n\nMap<Integer, String> users = new HashMap<>();\nusers.put(1, \"田中\");\nString name = users.get(1); // 田中"},
      {h:"4. Genericsとの関係",p:"List<String>のように型を指定する仕組みがGenericsです。格納できる型をコンパイル時にチェックでき、取り出すときの型変換も基本的に不要になります。Map<Integer, User>なら、Integerをキー、Userを値として扱います。",code:"List<String> names = new ArrayList<>();\nnames.add(\"田中\");\n// names.add(100); // コンパイルエラー"},
      {h:"5. 実務での使い分け",p:"SpringのServiceでDB検索結果を一覧として受け取るならList<UserDto>、IDから商品を何度も引くならMap<Integer, Product>が候補です。重複した権限コードを除きたい場合などはSet<String>が便利です。"},
      {h:"6. Spring APIとの関係",p:"ControllerがList<UserDto>を返すと、Springは通常JSON配列に変換してレスポンスを返します。Javaのコレクションは、DBの検索結果を加工してAPIレスポンスにするまでの橋渡しとして使われます。",code:"@GetMapping(\"/users\")\npublic List<UserDto> getUsers() {\n    return userService.findAll();\n}"},
      {h:"よくある勘違い・注意点",p:"HashSetやHashMapは要素の順序を保証しません。HashMapでは同じキーにputすると値が上書きされます。また、HashSetで独自クラスの重複を正しく判定するにはequals()とhashCode()の実装が重要です。List.of()で作ったリストは変更できません。"}
    ],
    quiz:{question:"ユーザーIDをキーにして、対応するユーザー情報をすばやく取り出したい。最も適したコレクションは？",choices:["ArrayList","HashSet","HashMap"],answer:"HashMap",explanation:"HashMapはキーと値をペアで管理するため、ユーザーIDをキーにしてユーザー情報を取得する用途に適しています。"},
    takeaway:"Listは順番のある一覧、Setは重複排除、Mapはキーと値の対応。データをどう使いたいかで選択する。"
  },
  {"day":"DAY 05","title":"Generics（ジェネリクス）","category":"Java応用","time":"12分","summary":"型を後から指定する仕組み。型安全性、自作クラス、Springのレスポンス設計との関係を理解する。","keywords":"Generics ジェネリクス 型パラメータ T extends ワイルドカード PECS 型消去 List ResponseEntity","sections":[{"h":"1. Genericsとは","p":"Genericsは、クラスやメソッドで扱うデータの型を後から指定できる仕組みです。List<String>なら文字列だけを格納でき、誤った型をコンパイル時に検出しやすくなります。"},{"h":"2. Genericsを使わない場合","p":"型を指定しないListには異なる型が混在でき、取り出すときにキャストが必要です。誤った型をキャストすると実行時にClassCastExceptionが発生します。","code":"List values = new ArrayList();\nvalues.add(\"田中\");\nvalues.add(100);\n\nString name = (String) values.get(1); // 実行時エラー"},{"h":"3. Genericsを使う","p":"List<String>のように型を指定すると、異なる型を追加できず、取り出すときのキャストも不要です。","code":"List<String> names = new ArrayList<>();\nnames.add(\"田中\");\n// names.add(100); // コンパイルエラー\nString name = names.get(0);"},{"h":"4. 自分でGenericsを定義する","p":"クラス名の後ろに<T>を付けると、利用時に型を指定できる汎用クラスを作れます。Tは型を表す仮の名前です。","code":"public class DataBox<T> {\n    private T data;\n    public void setData(T data) { this.data = data; }\n    public T getData() { return data; }\n}\n\nDataBox<String> box = new DataBox<>();\nbox.setData(\"Hello\");\nString value = box.getData();"},{"h":"5. 型に制限を付ける","p":"<T extends Number>と書くと、Numberまたはそのサブクラスに型を制限できます。IntegerやDoubleは指定できますが、Stringは指定できません。","code":"public static <T extends Number> double toDouble(T value) {\n    return value.doubleValue();\n}\n\ntoDouble(100);   // Integer\ntoDouble(10.5);  // Double"},{"h":"6. 実務・Springでの利用","p":"SpringではResponseEntity<UserDto>のように、レスポンスのデータ型をGenericsで表します。共通のレスポンスクラスを作り、ユーザー情報や商品情報など異なる型を安全に扱えます。","code":"public ResponseEntity<UserDto> getUser() {\n    UserDto user = userService.findUser();\n    return ResponseEntity.ok(user);\n}"},{"h":"よくある勘違い・注意点","p":"List<Integer>をList<Number>にそのまま代入することはできません。? extends NumberはNumber系の値を読み取る用途、? super IntegerはIntegerを書き込む用途に向きます（PECS）。またGenericsではintなどの基本型を直接指定できず、Integerなどのラッパークラスを使います。JavaのGenericsは型消去を採用しているため、実行時にTそのものをinstanceofで判定することはできません。"}],"quiz":{"question":"Genericsを使う主なメリットは？","choices":["処理速度を必ず速くする","型の間違いをコンパイル時に検出しやすくする","DB接続を自動化する"],"answer":"型の間違いをコンパイル時に検出しやすくする","explanation":"Genericsは型安全性を高め、誤った型の格納や不要なキャストを防ぎます。"},"takeaway":"Genericsは型を指定してクラスやメソッドを再利用する仕組み。型安全性を高め、ListやSpringのResponseEntityなど実務コードでも広く使われる。"},
  {"day":"DAY 06","title":"ラムダ式とStream API","category":"Java応用","time":"15分","summary":"処理を簡潔に書くラムダ式と、データの抽出・変換・集計を行うStream APIを理解する。","keywords":"ラムダ式 Stream filter map sorted distinct count Consumer Function Predicate Supplier メソッド参照 Spring DTO","sections":[{"h":"1. ラムダ式とは","p":"ラムダ式は、処理そのものを簡潔に記述する構文です。引数 -> 処理 の形で書き、forEachなどに渡して利用します。","code":"List<String> names = List.of(\"田中\", \"佐藤\", \"鈴木\");\nnames.forEach(name -> System.out.println(name));"},{"h":"2. 関数型インターフェース","p":"ラムダ式は、基本的に抽象メソッドを1つだけ持つ関数型インターフェースに対して使います。Consumerは値を受け取って処理し、Functionは値を変換し、Predicateは条件判定を行い、Supplierは値を生成します。","code":"Consumer<String> consumer = name -> System.out.println(name);\nconsumer.accept(\"田中\");"},{"h":"3. Stream APIとは","p":"Stream APIは、コレクションなどのデータを抽出・変換・集計する仕組みです。stream()で処理を開始し、filterやmapなどをつなげて書けます。","code":"List<String> result = names.stream()\n    .filter(name -> !name.equals(\"佐藤\"))\n    .toList();"},{"h":"4. よく使う操作","p":"filterは条件に合う要素を抽出、mapは別の値に変換、sortedは並び替え、distinctは重複除去、countは件数取得を行います。","code":"List<User> adults = users.stream()\n    .filter(user -> user.getAge() >= 20)\n    .toList();\n\nList<String> userNames = users.stream()\n    .map(User::getName)\n    .toList();\n\nList<User> sorted = users.stream()\n    .sorted(Comparator.comparing(User::getAge).reversed())\n    .toList();"},{"h":"5. 中間操作と終端操作","p":"filter・map・sortedは中間操作、toList・count・forEachは終端操作です。中間操作は遅延実行され、終端操作が呼び出されたときに必要な処理が実行されます。","code":"List<String> result = names.stream()\n    .filter(name -> name.length() >= 2) // 中間操作\n    .map(String::toUpperCase)           // 中間操作\n    .toList();                          // 終端操作"},{"h":"6. Webアプリ・Springでの利用","p":"Repositoryで取得したデータをServiceで絞り込み、DTOに変換してControllerから返す場面で使われます。データ件数が多い場合やDBで絞り込める場合は、全件をJava側に読み込むよりSQLやRepositoryで条件を指定する方が適切なこともあります。","code":"public List<ApplicationDto> getApplications() {\n    List<Application> applications = applicationRepository.findAll();\n\n    return applications.stream()\n        .filter(app -> app.getStatus().equals(\"ACTIVE\"))\n        .map(app -> new ApplicationDto(app.getId(), app.getName()))\n        .toList();\n}"},{"h":"よくある勘違い・注意点","p":"Streamを使うと必ず速くなるわけではありません。また、Stream処理は元のListを自動で書き換えません。Java 16以降のStream.toList()が返すListは変更不可です。結果を変更したい場合はCollectors.toCollection(ArrayList::new)などを使います。ラムダ式に複雑な処理を詰め込みすぎず、必要なら別メソッドに切り出しましょう。"}],"quiz":{"question":"Userの一覧から名前だけのListを作るときに使う操作は？","choices":["filter()","map()","count()"],"answer":"map()","explanation":"map()は各Userを名前など別のデータ型に変換するために使います。"},"takeaway":"ラムダ式は処理を簡潔に表し、Stream APIはデータの抽出・変換・集計をつなげて記述する。filter・map・終端操作の役割を理解することが実務コードを読む第一歩。"},
  {"day":"DAY 07","title":"Optional：nullを安全に扱う","category":"Java応用","time":"12分","summary":"値が存在しない可能性をOptionalで表現し、nullチェックやSpring Repositoryでの扱い方を理解する。","keywords":"Optional null isPresent isEmpty orElse orElseGet orElseThrow map flatMap Spring Optional<User> Repository","sections":[{"h":"1. nullとは何か","p":"Javaのnullは「参照先のオブジェクトが存在しない」ことを表します。nullの変数に対してメソッドを呼ぶとNullPointerExceptionが発生します。","code":"User user = null;\nString name = user.getName(); // NullPointerException"},{"h":"2. Optionalとは","p":"Optional<T>は、値が存在するかもしれないし、存在しないかもしれない状態を表す入れ物です。戻り値をOptional<User>にすると、呼び出し側に「Userが見つからない場合がある」と明示できます。","code":"Optional<User> result = userRepository.findById(10L);\n\nif (result.isPresent()) {\n    User user = result.get();\n    System.out.println(user.getName());\n}"},{"h":"3. 値がないときの処理","p":"orElseは値がなければ代わりの値を返します。orElseThrowは値がなければ例外を投げます。","code":"String name = optionalName.orElse(\"未登録\");\n\nUser user = userRepository.findById(id)\n    .orElseThrow(() -> new UserNotFoundException());"},{"h":"4. orElseとorElseGetの違い","p":"orElseの引数はOptionalに値があっても評価されます。一方orElseGetは値がない場合にだけSupplierの処理を実行します。重い処理や副作用がある処理では違いが重要です。","code":"String a = optional.orElse(createDefault());\nString b = optional.orElseGet(() -> createDefault());"},{"h":"5. mapで値を変換する","p":"Optionalのmapは、値が存在するときだけ変換処理を実行し、結果をOptionalで包みます。値がなければ空のOptionalのままです。","code":"Optional<String> name = userRepository.findById(id)\n    .map(User::getName);"},{"h":"6. Spring・APIでの利用","p":"Spring Data JPAのfindByIdはOptional<Entity>を返します。ServiceでorElseThrowを使えば、対象が存在しない場合の例外処理を明確にできます。例外をControllerAdviceでHTTP 404へ変換する設計とも組み合わせられます。","code":"public UserDto findUser(Long id) {\n    User user = userRepository.findById(id)\n        .orElseThrow(() -> new UserNotFoundException(id));\n    return new UserDto(user.getId(), user.getName());\n}"},{"h":"よくある勘違い・注意点","p":"Optional.get()を無条件に呼ぶと、値がない場合にNoSuchElementExceptionになります。存在確認なしのget()は避け、orElse・orElseGet・orElseThrow・mapなどを使いましょう。Optionalは主に戻り値で使い、Entityのフィールドやメソッド引数に多用するのは一般に推奨されません。またOptional自体をnullにしてはいけません。"}],"quiz":{"question":"Optionalの値がない場合に例外を投げたいとき、適切なのは？","choices":["orElse()","orElseThrow()","isPresent()"],"answer":"orElseThrow()","explanation":"orElseThrowは値が存在すればその値を返し、存在しなければ指定した例外を投げます。"},"takeaway":"Optionalは値がない可能性を型で表現する仕組み。Spring Data JPAのfindByIdなどで使われ、orElseThrowやmapを使うとnullチェックを整理できる。"}
];

const list = document.getElementById("lesson-list");
const search = document.getElementById("search-input");
const filters = document.getElementById("filters");
const empty = document.getElementById("empty-state");
const modal = document.getElementById("lesson-modal");
const modalContent = document.getElementById("modal-content");
let activeFilter = "すべて";

document.getElementById("lesson-count").innerHTML = String(lessons.length).padStart(2,"0") + ' <small>LESSONS</small>';

function renderLessons(){
  const q = search.value.trim().toLowerCase();
  const shown = lessons.filter(item => {
    const matchesFilter = activeFilter === "すべて" || item.category === activeFilter;
    const haystack = [item.title,item.summary,item.category,item.keywords].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(q);
  });
  list.innerHTML = shown.map(item => {
    const index = lessons.indexOf(item);
    return `<article class="lesson-card" role="button" tabindex="0" data-index="${index}" aria-label="${item.day} ${item.title}を読む">
      <div class="lesson-number">${item.day.replace("DAY ","D")}</div>
      <div><div class="lesson-meta"><span class="lesson-day">${item.day}</span><span class="lesson-tag">${item.category}</span></div><h3>${item.title}</h3><p>${item.summary}</p></div>
      <div class="lesson-arrow">↗</div>
    </article>`;
  }).join("");
  empty.hidden = shown.length !== 0;
}
function openLesson(index){
  const item = lessons[index];
  modalContent.innerHTML = `<div class="modal-kicker">${item.day} / ${item.category} / ${item.time}</div>
    <h2 id="modal-title">${item.title}</h2><p class="modal-lead">${item.summary}</p>
    <div class="lesson-body">${item.sections.map(s => `<section><h3>${s.h}</h3><p>${s.p}</p>${s.code ? `<pre><code>${escapeHtml(s.code)}</code></pre>` : ""}</section>`).join("")}
    <div class="takeaway"><b>KEY TAKEAWAY</b><p>${item.takeaway}</p></div>${item.quiz ? `<section class="quiz-box"><h3>理解確認ミニ問題</h3><p>${item.quiz.question}</p><ul>${item.quiz.choices.map(choice => `<li>${choice}</li>`).join("")}</ul><details><summary>解答を見る</summary><p><strong>${item.quiz.answer}</strong> — ${item.quiz.explanation}</p></details></section>` : ""}</div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}
function escapeHtml(value){return value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
list.addEventListener("click",e=>{const card=e.target.closest("[data-index]");if(card)openLesson(Number(card.dataset.index));});
list.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-index]")){e.preventDefault();openLesson(Number(e.target.dataset.index));}});
search.addEventListener("input",renderLessons);
filters.addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(!button)return;activeFilter=button.dataset.filter;filters.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===button));renderLessons();});
function closeModal(){modal.hidden=true;document.body.style.overflow="";}
document.getElementById("modal-close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();});
renderLessons();