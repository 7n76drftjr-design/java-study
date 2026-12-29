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
  {"day":"DAY 07","title":"Optional：nullを安全に扱う","category":"Java応用","time":"12分","summary":"値が存在しない可能性をOptionalで表現し、nullチェックやSpring Repositoryでの扱い方を理解する。","keywords":"Optional null isPresent isEmpty orElse orElseGet orElseThrow map flatMap Spring Optional<User> Repository","sections":[{"h":"1. nullとは何か","p":"Javaのnullは「参照先のオブジェクトが存在しない」ことを表します。nullの変数に対してメソッドを呼ぶとNullPointerExceptionが発生します。","code":"User user = null;\nString name = user.getName(); // NullPointerException"},{"h":"2. Optionalとは","p":"Optional<T>は、値が存在するかもしれないし、存在しないかもしれない状態を表す入れ物です。戻り値をOptional<User>にすると、呼び出し側に「Userが見つからない場合がある」と明示できます。","code":"Optional<User> result = userRepository.findById(10L);\n\nif (result.isPresent()) {\n    User user = result.get();\n    System.out.println(user.getName());\n}"},{"h":"3. 値がないときの処理","p":"orElseは値がなければ代わりの値を返します。orElseThrowは値がなければ例外を投げます。","code":"String name = optionalName.orElse(\"未登録\");\n\nUser user = userRepository.findById(id)\n    .orElseThrow(() -> new UserNotFoundException());"},{"h":"4. orElseとorElseGetの違い","p":"orElseの引数はOptionalに値があっても評価されます。一方orElseGetは値がない場合にだけSupplierの処理を実行します。重い処理や副作用がある処理では違いが重要です。","code":"String a = optional.orElse(createDefault());\nString b = optional.orElseGet(() -> createDefault());"},{"h":"5. mapで値を変換する","p":"Optionalのmapは、値が存在するときだけ変換処理を実行し、結果をOptionalで包みます。値がなければ空のOptionalのままです。","code":"Optional<String> name = userRepository.findById(id)\n    .map(User::getName);"},{"h":"6. Spring・APIでの利用","p":"Spring Data JPAのfindByIdはOptional<Entity>を返します。ServiceでorElseThrowを使えば、対象が存在しない場合の例外処理を明確にできます。例外をControllerAdviceでHTTP 404へ変換する設計とも組み合わせられます。","code":"public UserDto findUser(Long id) {\n    User user = userRepository.findById(id)\n        .orElseThrow(() -> new UserNotFoundException(id));\n    return new UserDto(user.getId(), user.getName());\n}"},{"h":"よくある勘違い・注意点","p":"Optional.get()を無条件に呼ぶと、値がない場合にNoSuchElementExceptionになります。存在確認なしのget()は避け、orElse・orElseGet・orElseThrow・mapなどを使いましょう。Optionalは主に戻り値で使い、Entityのフィールドやメソッド引数に多用するのは一般に推奨されません。またOptional自体をnullにしてはいけません。"}],"quiz":{"question":"Optionalの値がない場合に例外を投げたいとき、適切なのは？","choices":["orElse()","orElseThrow()","isPresent()"],"answer":"orElseThrow()","explanation":"orElseThrowは値が存在すればその値を返し、存在しなければ指定した例外を投げます。"},"takeaway":"Optionalは値がない可能性を型で表現する仕組み。Spring Data JPAのfindByIdなどで使われ、orElseThrowやmapを使うとnullチェックを整理できる。"},
  {
    day:"DAY 08", title:"マルチスレッドと並行処理", category:"Java応用", time:"15分",
    summary:"Thread・ExecutorService・synchronizedを理解し、Springの共有Beanで起きる競合を防ぐ。",
    keywords:"Thread start run ExecutorService スレッドプール synchronized 競合状態 Race Condition Spring Singleton",
    sections:[
      {h:"1. スレッドとは",p:"プロセス内で処理を実行する単位です。マルチスレッドでは複数の処理を並行して進められます。Webアプリでは複数ユーザーのリクエストを同時に処理するため、スレッドの理解が重要です。"},
      {h:"2. Threadの基本",p:"start()は新しいスレッドを開始します。run()を直接呼ぶと、通常のメソッド呼び出しとして現在のスレッドで実行されます。",code:"Thread thread = new Thread(() -> {\n    System.out.println(\"別スレッドで実行\");\n});\nthread.start();"},
      {h:"3. ExecutorServiceとスレッドプール",p:"実務ではスレッドを毎回newするより、ExecutorServiceでスレッドを管理する方法がよく使われます。スレッドプールはスレッドを再利用し、同時実行数などを管理します。",code:"ExecutorService executor =\n    Executors.newFixedThreadPool(3);\n\nexecutor.submit(() -> process());\nexecutor.shutdown();"},
      {h:"4. 競合状態とsynchronized",p:"複数スレッドが同じデータを同時に読み書きすると、更新が失われるなど予期しない結果になることがあります。これを競合状態といいます。synchronizedは同じロックを使う処理への同時アクセスを制御します。",code:"class Counter {\n    private int count = 0;\n    synchronized void increment() {\n        count++;\n    }\n}"},
      {h:"5. Springでの注意点",p:"SpringのSingleton Serviceは通常、複数リクエストから同じインスタンスが利用されます。リクエストごとのユーザー情報や申込情報をインスタンスフィールドに保存すると、別リクエストの値と混ざる危険があります。値は原則としてメソッド引数やローカル変数で扱いましょう。"},
      {h:"よくある勘違い",p:"スレッドを増やせば必ず速くなるわけではありません。CPU・メモリ・切り替えコストが増え、逆に遅くなることもあります。またsynchronizedを付ければ何でも安全になるわけではなく、共有データとロック範囲の設計が必要です。"}
    ],
    quiz:{question:"新しいスレッドを開始するメソッドは？",choices:["run()","start()","shutdown()"],answer:"start()",explanation:"start()が新しいスレッドを開始します。run()の直接呼び出しは通常のメソッド呼び出しです。"},
    takeaway:"Threadは処理の実行単位。ExecutorServiceで管理し、共有データへの同時アクセスによる競合に注意する。"
  },
  {
    day:"DAY 09", title:"JVMとメモリ管理", category:"Java応用", time:"15分",
    summary:"Javaコードが動く仕組み、JDK・JRE・JVM、ヒープ・スタック・GCを理解する。",
    keywords:"JVM JDK JRE bytecode javac heap stack Metaspace GC Docker OutOfMemoryError",
    sections:[
      {h:"1. Javaプログラムの実行",p:"Javaソースコード(.java)をjavacでコンパイルするとバイトコード(.class)が生成されます。JVMがバイトコードを読み込み、実行環境に合わせて動かします。",code:"javac Main.java\njava Main"},
      {h:"2. JDK・JRE・JVM",p:"JDKは開発ツール一式、JREは従来の実行環境、JVMはバイトコードを実行する仮想マシンです。現在はJREが独立製品として提供されない構成もあります。"},
      {h:"3. JVMの主なメモリ領域",p:"ヒープは通常のオブジェクト本体を格納します。スタックはスレッドごとのメソッド呼び出しやローカル変数などを管理します。Metaspaceはクラスのメタデータなどを管理します。参照型の変数が持つ参照値と、オブジェクト本体は別物です。",code:"User user = new User();\n// userの参照値とUserオブジェクト本体は別"},
      {h:"4. GCとは",p:"Garbage Collectionは、GCルートから到達できなくなったオブジェクトなどを回収する仕組みです。不要なオブジェクトでもstaticフィールドやコレクションなどから参照され続けると回収されず、メモリリークの原因になります。"},
      {h:"5. Docker・Payara・Kubernetesとの関係",p:"PayaraなどのJavaアプリケーションサーバーはJVM上で動作します。WARはアプリケーションの成果物でありJVMそのものではありません。コンテナではヒープだけでなくMetaspace・スレッドスタック・ネイティブメモリも含め、コンテナのメモリ上限とのバランスを考えます。",code:"java -Xms512m -Xmx1024m -jar app.jar\n// -Xms: 初期ヒープサイズ\n// -Xmx: 最大ヒープサイズ"},
      {h:"よくある勘違い",p:"GCがすべてのメモリ問題を解決するわけではありません。到達可能なオブジェクトは、不要に見えても回収されません。またヒープを大きくすればよいわけではなく、コンテナ全体のメモリ制限を考慮する必要があります。"}
    ],
    quiz:{question:"通常のnew User()で生成したオブジェクト本体が格納される領域は？",choices:["ヒープ","スタック","Metaspace"],answer:"ヒープ",explanation:"通常のJavaオブジェクト本体はヒープに格納されます。参照値とは区別して理解しましょう。"},
    takeaway:"JVMはバイトコードを実行する。ヒープ・スタック・Metaspaceの役割とGC、コンテナ全体のメモリ制限を理解する。"
  },
  {
    day:"DAY 10", title:"JUnitとMockitoによる単体テスト", category:"実務・Spring", time:"15分",
    summary:"JUnitのアサーションとMockitoのモックを使い、Serviceの業務ロジックを独立してテストする。",
    keywords:"JUnit Mockito Test assertEquals assertThrows Mock InjectMocks when thenReturn verify SpringBootTest Unit Test",
    sections:[
      {h:"1. 単体テストとは",p:"単体テストはメソッドやクラスなど小さな単位の動作を確認します。期待値と実際の結果を自動比較し、変更による不具合を早期に検出します。"},
      {h:"2. JUnitの基本",p:"@Testを付けたメソッドがテストとして実行されます。assertEqualsは期待値と実際の値を比較します。assertThrowsは指定した例外が発生することを確認します。",code:"@Test\nvoid 税額を計算できる() {\n    TaxService service = new TaxService();\n    int result = service.calculateTax(1000);\n    assertEquals(100, result);\n}"},
      {h:"3. Mockitoは何のため？",p:"ServiceがRepositoryや外部APIに依存する場合、本物のDBやネットワークを毎回用意せず、依存先をモック（代役）に置き換えられます。モックの戻り値をテスト側で指定できるため、正常系・異常系を再現しやすくなります。"},
      {h:"4. Mockitoの基本",p:"@Mockでモックを作り、@InjectMocksでテスト対象に注入します。when().thenReturn()で戻り値を指定し、verify()で呼び出しを確認します。",code:"@ExtendWith(MockitoExtension.class)\nclass UserServiceTest {\n    @Mock UserRepository repository;\n    @InjectMocks UserService service;\n\n    @Test\n    void 名前を取得できる() {\n        when(repository.findName(1L))\n            .thenReturn(\"Tanaka\");\n        assertEquals(\"Tanaka\", service.findName(1L));\n        verify(repository).findName(1L);\n    }\n}"},
      {h:"5. SpringBootTestとの違い",p:"MockitoExtensionによる単体テストは通常Springコンテナを起動せず、対象クラスのロジックを素早く確認します。@SpringBootTestはSpringのアプリケーションコンテキストを起動し、Beanや複数コンポーネントの連携を確認する用途に向きます。"},
      {h:"実務での注意点",p:"正常系だけでなく、データなし・重複・外部API失敗・DB例外などの異常系も考えます。モックを使ったテストでは実DBとの接続やSQLそのものは検証できないため、必要に応じて結合テストを別に用意します。"}
    ],
    quiz:{question:"Mockitoのwhen(repository.findById(1L)).thenReturn(value)の役割は？",choices:["DBに実データを登録する","モックの戻り値を指定する","テストを終了する"],answer:"モックの戻り値を指定する",explanation:"指定した呼び出しが行われたときに、モックが返す値を設定します。"},
    takeaway:"JUnitはテスト実行と結果判定、Mockitoは依存先の代役を作る。単体テストと結合テストの目的を分ける。"
  },
  {
    day:"DAY 11", title:"SpringのDIとBean", category:"実務・Spring", time:"15分",
    summary:"IoCコンテナ・Bean・コンストラクタインジェクションを理解し、Controller・Service・Repositoryのつながりを整理する。",
    keywords:"Spring DI IoC Bean Component Service Repository RestController Autowired Singleton constructor injection",
    sections:[
      {h:"1. DIがない場合",p:"Serviceの中でnew Repository()を行うと、Serviceが具体的な実装に強く結び付きます。テスト用の実装へ差し替えたい場合などに変更が難しくなります。"},
      {h:"2. DI（依存性の注入）とは",p:"クラスが必要とするオブジェクトを自分で生成せず、外部から渡してもらう仕組みです。コンストラクタで受け取ると依存関係が明確になります。",code:"public class UserService {\n    private final UserRepository repository;\n\n    public UserService(UserRepository repository) {\n        this.repository = repository;\n    }\n}"},
      {h:"3. BeanとIoCコンテナ",p:"Springが生成・管理するオブジェクトをBeanと呼びます。IoCコンテナは対象クラスを検出し、Beanを生成し、依存関係を解決して注入します。@Componentやその派生アノテーションがBean登録に使われます。"},
      {h:"4. よく使うアノテーション",p:"@Componentは汎用、@Serviceは業務ロジック、@Repositoryはデータアクセス、@RestControllerはREST APIの受付、@ConfigurationはBean定義など、役割を表します。"},
      {h:"5. コンストラクタインジェクション",p:"コンストラクタで依存先を受け取り、フィールドをfinalにできます。コンストラクタが1つだけなら、Springでは通常@Autowiredを省略できます。フィールドインジェクションより依存関係が明確で、テストもしやすくなります。",code:"@Service\npublic class UserService {\n    private final UserRepository repository;\n    public UserService(UserRepository repository) {\n        this.repository = repository;\n    }\n}"},
      {h:"6. Singletonとマルチスレッド",p:"BeanのデフォルトスコープはSingletonで、Springコンテナ内で基本的に1つのインスタンスが共有されます。複数リクエストが同じServiceを利用するため、ユーザー情報などリクエスト固有の値をインスタンスフィールドに保存しないようにします。"}
    ],
    quiz:{question:"SpringのBeanのデフォルトスコープは？",choices:["Request","Prototype","Singleton"],answer:"Singleton",explanation:"デフォルトではコンテナ内で基本的に1つのBeanインスタンスを共有します。"},
    takeaway:"DIは依存オブジェクトを外部から注入する設計。SpringのIoCコンテナがBeanを管理し、Singleton Beanの共有状態に注意する。"
  },
  {
    day:"DAY 12", title:"例外処理とSpring APIのエラーハンドリング", category:"実務・Spring", time:"15分",
    summary:"try-catch・throw・throws・独自例外から、SpringのHTTPエラーレスポンス変換までを理解する。",
    keywords:"Exception try catch finally Checked Unchecked RuntimeException throw throws custom exception try-with-resources RestControllerAdvice ExceptionHandler HTTP 404",
    sections:[
      {h:"1. 例外とは",p:"例外は、実行中に通常の処理を続けられない状況を表す仕組みです。例外が発生すると、通常はその地点からtryブロックの残りがスキップされ、対応するcatchへ制御が移ります。",code:"try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"計算できません\");\n}\nSystem.out.println(\"処理終了\");"},
      {h:"2. CheckedとUnchecked",p:"Checked Exceptionはコンパイル時にcatchまたはthrowsによる宣言が求められます。例はIOExceptionです。Unchecked ExceptionはRuntimeExceptionとそのサブクラスで、NullPointerExceptionやIllegalArgumentExceptionなどです。Errorは通常のアプリケーション処理で安易に捕まえる対象ではありません。"},
      {h:"3. throwとthrows",p:"throwは例外を実際に投げる命令、throwsはメソッドが例外を送出する可能性を宣言するものです。",code:"void register(int age) {\n    if (age < 0) {\n        throw new IllegalArgumentException(\n            \"年齢が不正です\");\n    }\n}\n\nvoid readFile() throws IOException {\n    // IOExceptionが発生する可能性\n}"},
      {h:"4. finallyとtry-with-resources",p:"finallyは通常、例外の有無にかかわらずtry-catch終了時に実行されます。ファイルやDB接続などAutoCloseableを実装したリソースは、try-with-resourcesを使うとブロック終了時に自動でcloseできます。",code:"try (var reader = Files.newBufferedReader(path)) {\n    String line = reader.readLine();\n} // readerは自動でclose"},
      {h:"5. 独自例外",p:"業務上のエラーを明確にするため、RuntimeExceptionを継承した独自例外を作れます。例としてUserNotFoundExceptionやDuplicateApplicationExceptionなどがあります。",code:"public class UserNotFoundException\n        extends RuntimeException {\n    public UserNotFoundException(Long id) {\n        super(\"ユーザーが存在しません: \" + id);\n    }\n}\n\nUser user = repository.findById(id)\n    .orElseThrow(() -> new UserNotFoundException(id));"},
      {h:"6. SpringでHTTPエラーに変換する",p:"Serviceで発生した独自例外を、@RestControllerAdviceと@ExceptionHandlerでHTTPレスポンスに変換できます。例えばユーザーが存在しない場合に404を返し、APIのエラー形式を統一できます。",code:"@RestControllerAdvice\npublic class GlobalExceptionHandler {\n    @ExceptionHandler(UserNotFoundException.class)\n    public ResponseEntity<String> handle(\n            UserNotFoundException e) {\n        return ResponseEntity\n            .status(HttpStatus.NOT_FOUND)\n            .body(e.getMessage());\n    }\n}"},
      {h:"よくある勘違い・注意点",p:"catch(Exception e)で何でもまとめたり、catch内で何もしない例外の握りつぶしは避けます。原因を記録し、必要に応じて適切な例外へ変換して呼び出し元へ伝えます。ログにパスワードやトークンなどの機密情報を出力しないことも重要です。"}
    ],
    quiz:{question:"Springで特定の例外をHTTP 404に変換する際に使える仕組みは？",choices:["@RestControllerAdviceと@ExceptionHandler","@Autowiredだけ","@ComponentScanだけ"],answer:"@RestControllerAdviceと@ExceptionHandler",explanation:"ControllerAdviceで横断的な例外処理を定義し、ExceptionHandlerで対象例外を指定できます。"},
    takeaway:"throwは例外の発生、throwsは宣言。独自例外で業務エラーを表し、SpringではControllerAdviceでHTTPレスポンスへ変換する。"
  }
  ,
  {
    day:"DAY 13", title:"Bean ValidationでAPI入力値を検証する", category:"実務・Spring", time:"15分",
    summary:"@NotNull・@NotBlank・@Size・@Validを理解し、不正なリクエストをControllerの入口で検出する。",
    keywords:"Bean Validation Jakarta Validation @Valid @Validated NotNull NotBlank NotEmpty Size Pattern Min Max ConstraintViolation MethodArgumentNotValidException REST API DTO",
    sections:[
      {h:"1. なぜ入力値の検証が必要？",p:"APIには画面以外からもリクエストが届きます。必須項目が空、文字数が上限超過、メール形式が不正といった入力をそのままServiceやDBへ渡すと、予期しないエラーや不正データにつながります。サーバー側で必ず検証します。"},
      {h:"2. DTOに制約を定義する",p:"Bean Validationでは、DTOのフィールドにアノテーションを付けて制約を宣言します。@NotNullはnull禁止、@NotBlankはnull・空文字・空白だけの文字列を禁止、@Sizeは長さや要素数の範囲を指定します。",code:"public class CreateUserRequest {\n    @NotBlank\n    @Size(max = 40)\n    private String name;\n\n    @NotBlank\n    @Email\n    private String email;\n}" },
      {h:"3. @NotNull・@NotEmpty・@NotBlankの違い",p:"@NotNullはnullでなければ通ります。空文字「」や空白だけの文字列も通ります。@NotEmptyはnullと空を禁止しますが、空白だけの文字列は通ります。@NotBlankは文字列がnull・空・空白だけの場合を禁止します。文字列の必須入力には@NotBlankがよく使われます。"},
      {h:"4. Controllerで@Validを使う",p:"リクエストDTOを受け取る引数に@Validを付けると、Controllerの処理に入る前に制約が検証されます。違反があれば通常MethodArgumentNotValidExceptionが発生し、正常な入力だけを後続処理へ渡せます。",code:"@PostMapping(\"/users\")\npublic UserDto create(\n        @Valid @RequestBody CreateUserRequest request) {\n    return userService.create(request);\n}"},
      {h:"5. 数値・形式・範囲を検証する",p:"@Min・@Maxは数値の範囲、@Patternは正規表現による形式、@Emailはメールアドレス形式を検証します。例えば申込人数を1〜5人に制限するなら、DTOに@Min(1)と@Max(5)を指定できます。",code:"public class ApplicationRequest {\n    @NotNull\n    @Min(1)\n    @Max(5)\n    private Integer applicantCount;\n\n    @Pattern(regexp = \"[0-9]{10,11}\")\n    private String phoneNumber;\n}"},
      {h:"6. エラーをAPIレスポンスにする",p:"入力エラーは利用者が修正できるよう、どの項目がなぜ不正なのかを返すと親切です。@RestControllerAdviceでMethodArgumentNotValidExceptionを処理し、HTTP 400と項目別エラーを返す設計がよく使われます。内部のスタックトレースや機密情報はレスポンスに含めません。",code:"@RestControllerAdvice\npublic class ValidationHandler {\n    @ExceptionHandler(MethodArgumentNotValidException.class)\n    public ResponseEntity<Map<String, String>> handle(\n            MethodArgumentNotValidException e) {\n        Map<String, String> errors = new HashMap<>();\n        e.getBindingResult().getFieldErrors().forEach(error ->\n            errors.put(error.getField(), error.getDefaultMessage()));\n        return ResponseEntity.badRequest().body(errors);\n    }\n}"},
      {h:"よくある勘違い・注意点",p:"フロントエンドの入力チェックだけでは不十分です。APIは直接呼び出せるため、サーバー側でも検証します。また@NotNullは空文字を禁止しません。制約アノテーションを使うには、利用するSpring Bootの構成に応じてValidation実装（例：spring-boot-starter-validation）が必要です。業務ルールが複雑な場合は、形式チェックと業務上の可否判定を分け、Service側でも検証します。"}
    ],
    quiz:{question:"文字列のnull・空文字・空白だけの入力をすべて禁止したい場合、最も適切な制約は？",choices:["@NotNull","@NotEmpty","@NotBlank"],answer:"@NotBlank",explanation:"@NotBlankは文字列がnull、空、空白だけの場合を不正とします。"},
    takeaway:"Bean ValidationはDTOに入力制約を宣言し、@ValidでController入口で検証する。画面側だけに頼らず、API側で不正入力を防ぎ、HTTP 400で分かりやすく返す。"
  },
  {
    "day": "DAY 14",
    "title": "equals()・hashCode()とHashMapの仕組み",
    "category": "Java応用",
    "time": "15分",
    "summary": "オブジェクトの同一性と等価性を区別し、HashMapがキーを検索する仕組みと実装ルールを理解する。",
    "keywords": "equals hashCode Object HashMap コレクション キー 同一性 等価性 bucket ハッシュ衝突",
    "sections": [
      {
        "h": "1. 同じオブジェクト？同じ内容？",
        "p": "Javaの==は、プリミティブ型では値を比較し、参照型では同じオブジェクトを指しているかを比較します。一方equals()は、クラスが定義した「等しい」の基準で比較します。例えば別々にnewしたStringでも、文字列の内容が同じならequals()はtrueになります。"
      },
      {
        "h": "2. equals()をオーバーライドする",
        "p": "業務上、ユーザーIDが同じなら同じユーザーとして扱いたい場合があります。そのような「値としての等しさ」を表現するためにequals()を実装します。",
        "code": "public class UserKey {\n    private final String userId;\n\n    public UserKey(String userId) {\n        this.userId = userId;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (!(obj instanceof UserKey)) return false;\n        UserKey other = (UserKey) obj;\n        return Objects.equals(userId, other.userId);\n    }\n}"
      },
      {
        "h": "3. hashCode()は何のため？",
        "p": "hashCode()はオブジェクトから検索用の整数値を返します。HashMapはまずハッシュ値を使って候補の格納場所（バケット）を絞り、その後equals()でキーが本当に一致するか確認します。ハッシュ値だけで同一性を決めるわけではありません。"
      },
      {
        "h": "4. equals()とhashCode()の重要ルール",
        "p": "equals()でtrueになる2つのオブジェクトは、必ず同じhashCode()を返さなければなりません。逆にhashCode()が同じでもequals()がtrueとは限りません。異なるキーが同じハッシュ値になることをハッシュ衝突と呼びます。",
        "code": "@Override\npublic int hashCode() {\n    return Objects.hash(userId);\n}"
      },
      {
        "h": "5. HashMapで何が起きる？",
        "p": "map.put(key, value)ではキーのhashCode()を使って格納先を決め、同じ場所に候補があればequals()で既存キーと比較します。get(key)でも同様に候補を絞ってからequals()で探します。そのためequals()だけ、またはhashCode()だけを独自実装すると、検索や重複判定が期待どおりに動かないことがあります。"
      },
      {
        "h": "6. Webアプリでの利用場面",
        "p": "例えば申込番号をキーにして処理結果をMapに保持したり、ユーザーIDをキーにして一時的な情報を管理したりする場面です。キーに使うオブジェクトの比較ルールが正しくないと、同じIDのつもりなのにget()で値を取得できない、Mapに重複登録される、といった不具合につながります。"
      },
      {
        "h": "よくある勘違い・注意点",
        "p": "Stringの==比較は内容比較ではありません。hashCode()が同じなら同じオブジェクト、という理解も誤りです。またHashMapのキーに使うフィールドを登録後に変更すると、ハッシュ値が変わり、格納済みの値を検索できなくなる可能性があります。キーにするクラスは不変（immutable）にするのが安全です。Java 17以降ならrecordも値ベースのequals()・hashCode()を自動生成します。",
        "code": "Map<UserKey, String> map = new HashMap<>();\nmap.put(new UserKey(\"U001\"), \"申込中\");\n\nString status = map.get(new UserKey(\"U001\"));\n// equals()とhashCode()が正しければ「申込中」を取得できる"
      }
    ],
    "takeaway": "equals()は値として等しいかを判定し、hashCode()はハッシュ検索の手がかりを返す。equals()がtrueならhashCode()も同じにし、Mapのキーは変更しない設計にする。"
  }
  ,
  {
    day:"DAY 15", title:"Generics（ジェネリクス）の仕組み", category:"Java応用", time:"15分",
    date:"2026-12-12",
    summary:"型パラメータで扱うデータ型を安全に指定する仕組みを理解し、List<T>・型安全性・型消去を学ぶ。",
    keywords:"Generics ジェネリクス 型パラメータ List<T> ArrayList 型安全性 コンパイル 型消去 bounded type parameter",
    sections:[
      {h:"学習履歴：2026年12月12日",p:"DAY 15。今回のテーマはGenericsです。コレクションを使うときに頻繁に登場する型パラメータを、仕組みから理解します。"},
      {h:"1. Genericsがないと何が困る？",p:"古いJavaのコレクションでは、要素をObjectとして扱うことがありました。Objectはあらゆる参照型の親なので何でも入れられますが、取り出すたびにキャストが必要で、間違った型を入れてもコンパイル時に気づきにくい問題がありました。Genericsは、クラスやメソッドが扱う型を利用時に指定する仕組みです。"},
      {h:"2. List<String>の意味",p:"List<String>は「String型の要素を扱うList」という意味です。型を指定すると、異なる型を追加しようとした時点でコンパイルエラーになります。取り出した値もStringとして扱えるため、キャストが不要です。",code:"List<String> names = new ArrayList<>();\nnames.add(\"Taro\");\nnames.add(\"Hanako\");\n// names.add(100); // コンパイルエラー\n\nString first = names.get(0); // キャスト不要"},
      {h:"3. 型パラメータTとは？",p:"List<T>のTは型パラメータです。実際に使うときにStringやIntegerなどの具体的な型を指定します。Tという文字自体に特別な意味はなく、E（Element）、K（Key）、V（Value）、R（Result）なども慣例的に使われます。",code:"public class Box<T> {\n    private T value;\n    public void set(T value) { this.value = value; }\n    public T get() { return value; }\n}\n\nBox<String> box = new Box<>();\nbox.set(\"申込データ\");\nString value = box.get();"},
      {h:"4. メソッドにもGenericsを使える",p:"クラス全体ではなく、メソッド単位で型パラメータを宣言できます。戻り値や引数の型を関連付けられるため、共通処理を型安全に再利用できます。",code:"public static <T> T first(List<T> list) {\n    return list.get(0);\n}\n\nString name = first(List.of(\"A\", \"B\"));\nInteger number = first(List.of(10, 20));"},
      {h:"5. 実務：APIレスポンスの共通化",p:"SpringのAPIでは、データ本体をTで表す共通レスポンスクラスを作る設計があります。ユーザーAPIならApiResponse<UserDto>、申込APIならApiResponse<ApplicationDto>のように使い分けられます。レスポンスの枠組みを共通化しながら、中身の型を保てます。",code:"public class ApiResponse<T> {\n    private T data;\n    private String message;\n    public ApiResponse(T data, String message) {\n        this.data = data;\n        this.message = message;\n    }\n}\n\nApiResponse<UserDto> response =\n    new ApiResponse<>(userDto, \"取得成功\");"},
      {h:"6. 型の範囲を制限する：境界型",p:"Tにどんな型でも指定できると困る場合、extendsで型の範囲を制限できます。例えばNumberを継承した型だけを受け付ければ、数値として扱えることが保証されます。",code:"public static <T extends Number> double toDouble(T value) {\n    return value.doubleValue();\n}\n\ndouble result = toDouble(100);"},
      {h:"7. よくある勘違い・注意点",p:"Genericsは実行時に型を自由に判定する仕組みではありません。Javaでは型消去（Type Erasure）により、Genericsの型情報の多くはコンパイル後の実行時には消去されます。そのためnew T()や、実行時にList<String>かList<Integer>かを通常のinstanceofで判定することはできません。またプリミティブ型のintなどは型引数にできず、Integerなどのラッパークラスを使います。"}
    ],
    quiz:{question:"List<String>にIntegerの値を追加しようとすると、通常どうなる？",choices:["実行時まで問題なく追加できる","コンパイルエラーになる","自動的にStringへ変換される"],answer:"コンパイルエラーになる",explanation:"Genericsによって要素の型がコンパイル時に検査されるため、String以外を追加できません。"},
    takeaway:"Genericsは型をパラメータ化し、共通処理の再利用とコンパイル時の型安全性を両立する。List<String>のように具体的な型を指定し、実行時には型消去される点も押さえる。"
  },

  {
    day:"DAY 16", title:"Genericsのワイルドカード（? extends・? super）", category:"Java応用", time:"15分",
    date:"2026-12-13",
    summary:"List<Integer>をList<Number>として扱えない理由と、? extends・? superによる安全なデータ受け渡しを理解する。",
    keywords:"Generics ジェネリクス ワイルドカード wildcard extends super PECS 共変 反変 List Number Integer コレクション",
    sections:[
      {h:"学習履歴：2026年12月13日",p:"DAY 16。前回のGenericsの続きとして、型の範囲を柔軟に表現するワイルドカードを学びます。"},
      {h:"1. なぜList<Integer>をList<Number>に代入できない？",p:"IntegerはNumberのサブクラスですが、List<Integer>はList<Number>のサブクラスではありません。もし代入できると、Integer専用のリストにDoubleを追加できてしまい、型安全性が壊れます。この性質をジェネリクスの不変性と呼びます。",code:"List<Integer> integers = new ArrayList<>();\n// List<Number> numbers = integers; // コンパイルエラー"},
      {h:"2. ? extends：読み取り側に向く",p:"List<? extends Number>は「Number、またはNumberのサブクラスを要素に持つList」を受け取れます。List<Integer>もList<Double>も渡せます。取り出した値はNumberとして扱えます。一方、どの具体的なサブタイプのListか分からないため、null以外の値を安全に追加できません。",code:"static double total(List<? extends Number> values) {\n    double sum = 0;\n    for (Number value : values) {\n        sum += value.doubleValue();\n    }\n    return sum;\n}\n\nList<Integer> scores = List.of(80, 90);\ndouble result = total(scores);"},
      {h:"3. ? super：書き込み側に向く",p:"List<? super Integer>は「Integer、またはIntegerの親型を要素に持つList」を受け取れます。List<Integer>、List<Number>、List<Object>にIntegerを追加できます。ただし取り出した値はIntegerとは限らず、Objectとして扱います。",code:"static void addScores(List<? super Integer> target) {\n    target.add(80);\n    target.add(90);\n}\n\nList<Number> values = new ArrayList<>();\naddScores(values);"},
      {h:"4. 覚え方：PECS",p:"PECSはProducer Extends, Consumer Superの略です。値を取り出して利用する側（Producer）ならextends、値を受け取って追加する側（Consumer）ならsuperを選ぶ、という目安です。両方の役割が必要なら、ワイルドカードを使わず型パラメータ<T>で表す設計も検討します。"},
      {h:"5. 実務での利用場面",p:"共通の集計メソッドがList<Integer>やList<Double>を受け取りたいなら、List<? extends Number>にすると呼び出し側の自由度が上がります。反対に、共通処理がIntegerの値をコレクションへ追加するならList<? super Integer>が候補です。APIのDTO一覧を共通処理へ渡す場合も、親インターフェースや基底クラスとの関係を整理して型を設計します。"},
      {h:"6. よくある勘違い・注意点",p:"extendsは継承の向きが上限、superは下限を表します。? extends NumberからIntegerを追加できるわけではありません。また、ワイルドカードは型安全性を保ったまま受け入れ可能な型の範囲を広げる仕組みで、型チェックを無効にするものではありません。"}
    ],
    quiz:{question:"List<Integer>から数値を取り出して合計したい。引数の型として最も適切なのは？",choices:["List<? extends Number>","List<? super Number>","List<Number>"],answer:"List<? extends Number>",explanation:"数値を取り出してNumberとして利用するProducer側なので、? extends Numberが適しています。"},
    takeaway:"? extends TはT系の値を安全に読み取る側、? super TはTを追加する側に向く。PECS（Producer Extends, Consumer Super）を設計の目安にする。"
  }
,
  {
    day:"DAY 17", title:"Stream APIの仕組み：遅延評価と処理パイプライン", category:"Java応用", time:"15分",
    date:"2026-12-14",
    summary:"Streamの中間操作・終端操作、遅延評価、1件ずつ処理が流れる仕組みと、実務での使いどころを理解する。",
    keywords:"Stream ストリーム 遅延評価 lazy evaluation filter map forEach collect toList pipeline 中間操作 終端操作 Java API",
    sections:[
      {h:"学習履歴：2026年12月14日",p:"DAY 17。前回のStream入門を踏まえ、Streamがいつ・どのような順番で処理を実行するのかを深掘りします。"},
      {h:"1. Streamはデータそのものではなく処理の流れ",p:"Listはデータを保持しますが、Streamはデータをどう処理するかを表す仕組みです。stream()で処理の流れを作り、filterやmapで加工方法をつなぎ、最後にtoListやcountなどで結果を確定します。Streamを作っただけでは、通常まだ要素の処理は始まりません。",code:"List<String> names = List.of(\"田中\", \"佐藤\", \"鈴木\");\n\nStream<String> stream = names.stream()\n    .filter(name -> name.length() == 2);"},
      {h:"2. 中間操作と終端操作",p:"filter・map・sortedなどは中間操作で、別のStreamを返します。toList・count・forEach・collectなどは終端操作で、処理を実行して結果を確定します。終端操作がないStreamは、基本的に実際のデータ処理をしません。",code:"List<String> result = names.stream()\n    .filter(name -> name.startsWith(\"佐\")) // 中間操作\n    .map(String::toUpperCase)                // 中間操作\n    .toList();                               // 終端操作"},
      {h:"3. 遅延評価：終端操作まで実行を待つ",p:"Streamの中間操作は遅延評価されます。パイプラインを組み立てている段階では処理せず、終端操作が呼ばれたタイミングで必要な分だけ実行します。これにより、limitなどと組み合わせて不要な要素の処理を避けられます。",code:"long count = names.stream()\n    .filter(name -> {\n        System.out.println(\"検査: \" + name);\n        return name.length() == 2;\n    })\n    .count(); // ここで初めてfilterが実行される"},
      {h:"4. 要素ごとにパイプラインを流れる",p:"Streamは、必ずしも全件にfilterを実行してから全件にmapを実行する、という単純な段階処理ではありません。多くのパイプラインでは、1要素をfilterに通し、通過した要素を続けてmapへ流します。途中で条件に合わなければ、その要素の後続処理は行われません。",code:"List<String> result = names.stream()\n    .filter(name -> {\n        System.out.println(\"filter: \" + name);\n        return name.startsWith(\"田\");\n    })\n    .map(name -> {\n        System.out.println(\"map: \" + name);\n        return name + \"さん\";\n    })\n    .toList();"},
      {h:"5. 実務：APIの検索結果を加工する",p:"Repositoryから取得した申込一覧を、状態で絞り込み、レスポンスDTOへ変換する処理などで使います。ただし、DBで条件検索やページングができるなら、全件取得後にJavaのStreamで絞るより、SQLやRepository側で絞り込む方が効率的な場合があります。",code:"List<ApplicationDto> response = applications.stream()\n    .filter(app -> app.getStatus() == Status.ACTIVE)\n    .map(app -> new ApplicationDto(\n        app.getId(), app.getApplicantName()))\n    .toList();"},
      {h:"6. よくある勘違い・注意点",p:"Streamを使えば必ず高速になるわけではありません。Streamは通常、一度終端操作を行うと再利用できません。また、ラムダ内で外部変数や共有オブジェクトを変更する副作用は、処理の追跡を難しくします。並列Streamも常に速いわけではなく、処理量・スレッド安全性・実行環境を考慮して選びます。"}
    ],
    quiz:{question:"filter()やmap()を呼び出しただけで、通常その場で全要素の処理は実行される？",choices:["実行される","終端操作が呼ばれるまで実行されない","Streamを作った時点で実行済み"],answer:"終端操作が呼ばれるまで実行されない",explanation:"filterやmapは中間操作で遅延評価されます。toListやcountなどの終端操作で処理が実行されます。"},
    takeaway:"Streamはデータではなく処理パイプライン。中間操作で処理を組み立て、終端操作で実行する。遅延評価と副作用への注意を理解すると、実務のStreamコードを正確に読める。"
  }
,
  {
    day:"DAY 18", date:"2026-12-15", title:"Optionalの実務的な使い方", category:"Java応用", time:"15分",
    summary:"nullを安全に扱うOptional。orElseとorElseGet、map・flatMap、Spring Repositoryでの使い方を理解する。",
    keywords:"Optional null NullPointerException orElse orElseGet orElseThrow map flatMap Spring Data JPA Repository",
    sections:[
      {h:"1. nullが引き起こす問題",p:"Javaでは、値が存在しないことをnullで表すことがあります。nullに対してメソッドを呼ぶとNullPointerExceptionが発生します。Optionalは、値が存在する場合と存在しない場合を明示的に表す入れ物です。",code:"String name = null;\n// name.length(); // NullPointerException"},
      {h:"2. Optionalの基本",p:"Optional.of(value)はnullではない値を包みます。Optional.ofNullable(value)はnullの可能性がある値を包みます。値がない場合はOptional.empty()を使います。",code:"Optional<String> name = Optional.ofNullable(findName());\n\nif (name.isPresent()) {\n    System.out.println(name.get());\n}"},
      {h:"3. orElseとorElseGetの違い",p:"どちらも値が存在しない場合の代替値を指定します。ただしorElseの引数はOptionalに値があっても先に評価されます。orElseGetは値がない場合にだけSupplierが実行されます。重い処理やDBアクセスを代替処理に置く場合は違いが重要です。",code:"String a = optional.orElse(createDefault());\nString b = optional.orElseGet(() -> createDefault());"},
      {h:"4. mapで値を変換する",p:"mapはOptional内に値があれば、その値を別の値へ変換し、Optionalとして返します。値がなければ変換処理は実行されず、空のOptionalのままです。",code:"Optional<String> upper = Optional.of(\"java\")\n    .map(String::toUpperCase);"},
      {h:"5. flatMapでOptionalの入れ子を防ぐ",p:"変換先のメソッド自体がOptionalを返す場合、mapを使うとOptional<Optional<T>>になります。flatMapは入れ子を一段平らにしてOptional<T>として扱えます。",code:"Optional<User> user = findUser(id);\nOptional<String> email = user\n    .flatMap(User::getEmailOptional);"},
      {h:"6. Spring Repositoryでの利用",p:"Spring Data JPAのfindByIdは、対象が見つからない可能性をOptional<T>で表します。見つからない場合の扱いを呼び出し側で明確にできます。",code:"public UserDto getUser(Long id) {\n    User user = userRepository.findById(id)\n        .orElseThrow(() -> new UserNotFoundException(id));\n    return UserDto.from(user);\n}"},
      {h:"7. よくある勘違い・注意点",p:"Optionalはnullを完全になくす魔法ではありません。Optional自体をnullにしないこと、フィールドやDTOのプロパティにむやみに使わず、主に戻り値で使うことが基本です。get()を無条件に呼ぶと値がない場合に例外になるため、orElse・orElseGet・orElseThrowなどで意図を表します。"}
    ],
    quiz:{question:"Optionalに値がある場合、代替値を作る処理を実行せずに済むのはどちら？",choices:["orElse(createDefault())","orElseGet(() -> createDefault())","get()"],answer:"orElseGet(() -> createDefault())",explanation:"orElseの引数は呼び出し前に評価されます。orElseGetは値がない場合だけSupplierを実行します。"},
    takeaway:"Optionalは値の有無を型で表現する。戻り値のnull判定を明確にし、orElseとorElseGetの評価タイミング、mapとflatMapの違いを理解して使う。"
  }
  ,{
    day:"DAY 19", title:"ラムダ式と関数型インターフェース", category:"Java応用", time:"15分",
    summary:"Predicate・Function・Consumer・Supplierの役割と、ラムダ式が動く仕組みを理解する。SpringやStreamでの利用場面も解説。",
    keywords:"ラムダ式 関数型インターフェース FunctionalInterface Predicate Function Consumer Supplier メソッド参照 Stream Spring",
    sections:[
      {h:"学習履歴：2026年12月16日",p:"DAY 19。前回のOptional・Streamの学習を踏まえ、処理を値として渡すラムダ式と、その受け皿になる関数型インターフェースを学びます。"},
      {h:"1. ラムダ式は何をしている？",p:"ラムダ式は、処理を短い形で表すJavaの構文です。たとえば name -> name.length() は、Stringを受け取り、その長さを返す処理を表します。処理を変数に代入したり、メソッドの引数として渡したりできます。",code:"Function<String, Integer> length = name -> name.length();\nint result = length.apply(\"Java\"); // 4"},
      {h:"2. 関数型インターフェースが受け皿になる",p:"関数型インターフェースは、抽象メソッドを1つだけ持つインターフェースです。ラムダ式は、その1つのメソッドの実装として扱われます。@FunctionalInterfaceを付けると、誤って抽象メソッドを増やした場合にコンパイル時に検出できます。",code:"@FunctionalInterface\ninterface Greeting {\n    void say(String name);\n}\n\nGreeting greeting = name -> System.out.println(\"Hello \" + name);\ngreeting.say(\"Taro\");"},
      {h:"3. よく使う4つの標準インターフェース",p:"Predicate<T>はTを受け取りbooleanを返す条件判定、Function<T,R>はTをRに変換、Consumer<T>はTを受け取って処理し戻り値を返さない、Supplier<T>は引数なしでTを供給します。名前と入出力をセットで覚えると読みやすくなります。",code:"Predicate<String> notEmpty = s -> !s.isEmpty();\nFunction<String, Integer> length = String::length;\nConsumer<String> logger = s -> System.out.println(s);\nSupplier<String> defaultName = () -> \"Guest\";\n\nboolean valid = notEmpty.test(\"Java\");\nInteger size = length.apply(\"Java\");\nlogger.accept(\"処理開始\");\nString name = defaultName.get();"},
      {h:"4. Streamでどう使われる？",p:"StreamのfilterはPredicate、mapはFunction、forEachはConsumerを受け取ります。つまり、Streamのラムダ式は、これらの関数型インターフェースの実装をその場で渡していると考えられます。",code:"List<String> names = List.of(\"田中\", \"佐藤\", \"鈴木\");\nList<Integer> lengths = names.stream()\n    .filter(name -> name.startsWith(\"田\"))\n    .map(String::length)\n    .toList();"},
      {h:"5. メソッド参照との関係",p:"既存メソッドをそのまま呼び出すだけなら、ラムダ式をメソッド参照に置き換えられる場合があります。String::lengthは name -> name.length() と同じ目的です。複雑な処理を無理にメソッド参照にせず、読みやすい方を選びます。",code:"names.stream()\n    .map(name -> name.toUpperCase())\n    .toList();\n\n// 同じ処理をメソッド参照で表現\nnames.stream()\n    .map(String::toUpperCase)\n    .toList();"},
      {h:"6. 実務：処理を引数として渡す",p:"Serviceの共通処理に条件や変換方法を渡したいとき、PredicateやFunctionを引数にできます。またSupplierは、Optional.orElseGetのように必要になったときだけ値を作る処理で利用されます。Spring自体でもコールバックや設定処理など、処理を渡す設計に出会います。",code:"public List<User> findMatching(\n        List<User> users, Predicate<User> condition) {\n    return users.stream()\n        .filter(condition)\n        .toList();\n}\n\nList<User> adults = findMatching(users,\n    user -> user.getAge() >= 20);"},
      {h:"7. よくある勘違い・注意点",p:"ラムダ式は別スレッドで実行される仕組みではありません。渡された場所がいつ・どのスレッドで呼び出すかによって実行タイミングが決まります。また、外側のローカル変数を参照する場合、その変数はfinalまたは実質的finalである必要があります。ラムダ内で共有オブジェクトを変更すると、並行処理や副作用の問題につながることがあります。"},
      {h:"8. 理解確認ミニ問題",p:"問題：文字列を受け取り、文字数（Integer）に変換する処理に適した関数型インターフェースはどれでしょう？ A：Predicate<String> / B：Function<String, Integer> / C：Consumer<String>。正解はBです。Function<T,R>は入力Tを出力Rへ変換する役割です。"}
    ],
    takeaway:"ラムダ式は処理を簡潔に渡す構文。Predicateは判定、Functionは変換、Consumerは処理、Supplierは値の供給。Streamのfilter・map・forEachやOptionalのorElseGetの理解につながる。"
  },

  {
    day:"DAY 20", title:"Stream APIのCollectors：groupingBy・toMap・joining", category:"Java応用", time:"15分",
    summary:"Streamの結果を集計・グループ化・Map化するCollectorsを学ぶ。申込データの集計やAPIレスポンス加工に応用する。",
    keywords:"Stream Collectors collect groupingBy toMap joining counting summingInt averagingInt partitioningBy Java API 集計 グループ化",
    sections:[
      {h:"学習履歴：2026年12月17日",p:"DAY 20。前回までのStream・ラムダ式の学習を踏まえ、Streamの処理結果をList以外の形にまとめるCollectorsを学びます。"},
      {h:"1. collect()は何をする？",p:"filterやmapで加工したStreamの要素を、List・Map・集計値などの結果にまとめる終端操作です。collect(Collectors...)の形で、どのようにまとめるかを指定します。",code:"List<String> names = users.stream()\n    .map(User::getName)\n    .collect(Collectors.toList());"},
      {h:"2. groupingBy：項目ごとにグループ化",p:"groupingByは、指定した分類キーごとに要素をまとめます。戻り値は通常Map<K, List<T>>です。申込状態ごとに申込一覧を分ける、といった処理に使えます。",code:"Map<Status, List<Application>> byStatus = applications.stream()\n    .collect(Collectors.groupingBy(Application::getStatus));"},
      {h:"3. counting・summingInt：グループごとに集計",p:"groupingByの第2引数に下流Collectorを指定すると、グループ内の件数や合計を直接集計できます。",code:"Map<Status, Long> counts = applications.stream()\n    .collect(Collectors.groupingBy(\n        Application::getStatus, Collectors.counting()));\n\nMap<Status, Integer> totals = applications.stream()\n    .collect(Collectors.groupingBy(\n        Application::getStatus,\n        Collectors.summingInt(Application::getAmount)));"},
      {h:"4. toMap：キーと値のMapを作る",p:"toMapは各要素からMapのキーと値を作ります。ただし同じキーが複数あると、重複キーの例外が発生します。重複時の扱いを第3引数のマージ関数で指定できます。",code:"Map<Long, Application> byId = applications.stream()\n    .collect(Collectors.toMap(\n        Application::getId,\n        Function.identity(),\n        (oldValue, newValue) -> newValue));"},
      {h:"5. joining：文字列を連結する",p:"joiningは文字列要素を区切り文字付きで連結します。ログ出力やCSV形式の簡易生成などに使えます。ただし利用者入力を含むCSVでは、適切なエスケープ処理が別途必要です。",code:"String namesText = users.stream()\n    .map(User::getName)\n    .collect(Collectors.joining(\", \"));"},
      {h:"6. 実務：API用の集計データを作る",p:"申込一覧から状態別件数を作り、管理画面向けのレスポンスに渡せます。データ量が多い場合やDBで集計できる場合は、全件をJavaへ読み込む前にSQL側で集計する方が効率的なことがあります。"},
      {h:"7. よくある勘違い・注意点",p:"toMapは重複キーの扱いを決めないと例外になります。groupingByはキーごとにListを作るため、件数だけ欲しいならcountingを組み合わせます。またCollectors.toList()の結果の変更可否を前提にしないでください。変更可能性が必要ならArrayListへコピーするなど、明示的に扱います。"},
      {h:"8. 理解確認ミニ問題",p:"問題：申込一覧をステータスごとに分類し、各ステータスに属する申込のListを作るCollectorsは？ A：joining() / B：groupingBy(Application::getStatus) / C：counting()。正解はBです。groupingByは分類キーごとに要素をまとめます。"}
    ],
    takeaway:"collectはStreamの結果をまとめる終端操作。groupingByは分類、counting・summingIntは集計、toMapはMap化、joiningは文字列連結に使う。toMapの重複キーと大量データの集計場所に注意する。"
  }

  ,{
    day:"DAY 21", title:"CompletableFuture：非同期処理を組み立てる", category:"Java応用", time:"15分",
    summary:"CompletableFutureで時間のかかる処理を非同期実行し、結果の変換・連結・例外処理を行う。Web APIでの外部サービス呼び出しにも応用する。",
    keywords:"CompletableFuture Future 非同期処理 thenApply thenCompose thenCombine exceptionally ExecutorService Spring Web API 並行処理",
    sections:[
      {h:"学習履歴：2026年12月18日",p:"DAY 21。スレッドとExecutorServiceの基礎を踏まえ、非同期処理の結果を後続処理へつなぐCompletableFutureを学びます。"},
      {h:"1. 非同期処理とは",p:"通常のメソッド呼び出しでは、呼び出した処理が終わるまで次の行へ進みません。非同期処理では、時間のかかる仕事を別の実行スレッドへ渡し、呼び出し元は完了を待たずに別の処理を進められます。ただし、非同期にしただけで処理全体が必ず速くなるわけではありません。",code:"CompletableFuture<String> future =\n    CompletableFuture.supplyAsync(() -> callExternalApi());"},
      {h:"2. FutureとCompletableFuture",p:"Futureは非同期処理の結果を後から取得する仕組みです。get()で結果を取得できますが、完了していなければ呼び出し元が待たされます。CompletableFutureは結果ができた後の処理を登録でき、非同期処理をつなげやすくしています。"},
      {h:"3. thenApply：結果を変換する",p:"thenApplyは、前の処理が正常終了したとき、その結果を別の値へ変換します。mapに似た役割で、処理結果からDTOを作る場面で使えます。",code:"CompletableFuture<UserDto> dtoFuture =\n    CompletableFuture.supplyAsync(() -> userClient.fetchUser(1L))\n        .thenApply(user -> new UserDto(user.getId(), user.getName()));"},
      {h:"4. thenCompose：非同期処理をつなぐ",p:"次の処理自体がCompletableFutureを返す場合はthenComposeを使います。thenApplyでつなぐとCompletableFuture<CompletableFuture<T>>のように入れ子になるところを、1段にまとめます。",code:"CompletableFuture<OrderDto> result =\n    findUserAsync(userId)\n        .thenCompose(user -> findOrderAsync(user.getId()));"},
      {h:"5. thenCombine：独立した処理を組み合わせる",p:"互いに依存しない2つの非同期処理を並行して開始し、両方の結果がそろったら組み合わせます。ユーザー情報とポイント情報を別々のサービスから取得する場合などに使えます。",code:"var userFuture = fetchUserAsync(id);\nvar pointFuture = fetchPointsAsync(id);\nCompletableFuture<UserSummary> summary =\n    userFuture.thenCombine(pointFuture,\n        (user, points) -> new UserSummary(user, points));"},
      {h:"6. 例外処理：exceptionally",p:"非同期処理で例外が発生すると、Futureは例外完了状態になります。exceptionallyで代替値を返すなど、失敗時の扱いを明示できます。業務上の失敗を成功扱いにしてよいかは慎重に判断します。",code:"CompletableFuture<String> result = callAsync()\n    .exceptionally(ex -> {\n        log.error(\"外部呼び出しに失敗\", ex);\n        return \"代替値\";\n    });"},
      {h:"7. Web API・Springでの利用",p:"外部APIを複数呼び出す集約APIなどで、独立したI/O処理を並行実行する設計に使えます。Spring MVCではCompletableFutureを返す非同期Controllerの構成も可能です。ただし、HTTPクライアント、スレッドプール、タイムアウト、キャンセル、例外のHTTP変換まで設計する必要があります。"},
      {h:"8. よくある勘違い・注意点",p:"supplyAsyncの既定実行先は通常ForkJoinPool.commonPoolで、Webアプリの処理に無条件で使うのは避けたい場合があります。I/O待ちが多い処理では専用Executorを検討します。また、join()やget()をすぐ呼ぶと呼び出し元が待つため、非同期の利点を失うことがあります。スレッド数、接続プール、相手APIの制限、タイムアウトも考慮してください。"},
      {h:"9. 理解確認ミニ問題",p:"問題：CompletableFutureを返す非同期処理Aの完了後、その結果を使って非同期処理Bを開始し、Futureの入れ子にせずつなぐメソッドは？ A：thenApply / B：thenCompose / C：thenCombine。正解はBです。thenComposeは非同期処理を連結してFutureの入れ子を避けます。"}
    ],
    takeaway:"CompletableFutureは非同期処理の結果を後続処理へつなぐ仕組み。thenApplyは値の変換、thenComposeは非同期処理の連結、thenCombineは独立した結果の合成。Executor・タイムアウト・例外処理まで含めて設計する。"
  }

  ,{
    day:"DAY 22", title:"排他制御：synchronized・volatile・AtomicInteger", category:"Java応用", time:"15分",
    date:"2026-12-19",
    summary:"複数スレッドが同じデータを同時に扱うと起きる競合を理解し、synchronized・volatile・AtomicIntegerの役割とSpring Singleton Beanでの注意点を学ぶ。",
    keywords:"マルチスレッド 排他制御 synchronized volatile AtomicInteger race condition データ競合 スレッドセーフ Spring Singleton Bean",
    sections:[
      {h:"学習履歴：2026年12月19日",p:"DAY 22。前回の非同期処理から一歩進み、複数スレッドが同じデータへ同時アクセスすると何が起きるかを学びます。"},
      {h:"1. 同時実行で起きる問題：競合状態",p:"複数スレッドが同じ変数を読み書きすると、処理の順番によって結果が変わることがあります。例えばcount++は、値を読む・1を足す・書き戻すという複数の操作です。2つのスレッドが同じ値を読み取ってから書き戻すと、片方の更新が失われる可能性があります。これを競合状態（Race Condition）と呼びます。",code:"class Counter {\n    int count = 0;\n    void increment() { count++; } // 複数操作であり原子的ではない\n}"},
      {h:"2. synchronized：同時に入れるスレッドを制限する",p:"synchronizedを付けたメソッドやブロックは、同じロックを取得したスレッドだけが同時に実行できます。あるスレッドがロックを保持している間、別スレッドはロックが解放されるまで待ちます。",code:"class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public synchronized int getCount() { return count; }\n}"},
      {h:"3. ロック範囲に注意",p:"インスタンスのsynchronizedメソッドは、そのインスタンス自身（this）をロックします。同じCounterインスタンスを共有していれば排他制御できますが、別々のCounterインスタンス同士は互いにブロックしません。static synchronizedはクラスに対応するClassオブジェクトをロックします。ロック範囲を広くしすぎると待ち時間が増えるため、必要な範囲だけを保護します。"},
      {h:"4. volatile：値の見え方を保証する",p:"volatileは、あるスレッドが書き込んだ値を別スレッドが読み取る際の可視性を保証するために使います。停止フラグなどに役立ちます。ただしvolatileはcount++のような複数段階の処理を原子的にはしません。",code:"class Worker {\n    private volatile boolean running = true;\n    public void stop() { running = false; }\n    public void run() {\n        while (running) { /* 処理を続ける */ }\n    }\n}"},
      {h:"5. AtomicInteger：カウンターを原子的に更新する",p:"単純な整数カウンターならAtomicIntegerが便利です。incrementAndGet()などの操作は原子的に実行されるため、複数スレッドから更新しても通常のcount++のような更新の取りこぼしを防げます。内部ではCAS（Compare-And-Set）などの仕組みが利用されます。",code:"AtomicInteger count = new AtomicInteger(0);\ncount.incrementAndGet();\nint current = count.get();"},
      {h:"6. Spring Singleton Beanでの実務上の注意",p:"SpringのServiceはデフォルトでSingletonとして共有されます。複数のHTTPリクエストが同じServiceインスタンスを同時に呼び出すため、リクエストごとの申込情報やユーザーIDをインスタンスフィールドに保存すると、別リクエストの値が混ざる危険があります。基本はローカル変数やメソッド引数で扱い、共有状態が本当に必要な場合だけ適切な排他制御を設計します。",code:"@Service\npublic class ApplicationService {\n    public Result register(Request request) {\n        int amount = request.getAmount(); // ローカル変数\n        return process(amount);\n    }\n}"},
      {h:"7. よくある勘違い・注意点",p:"synchronizedは同じロックを共有する範囲にしか効きません。volatileは可視性のための仕組みで、複合操作の原子性を保証しません。AtomicIntegerは単一の数値操作には便利ですが、複数フィールドをまとめて整合させる用途には不十分です。複数ロックを異なる順番で取得するとデッドロックの原因にもなります。"},
      {h:"8. 理解確認ミニ問題",p:"問題：別スレッドから停止フラグを書き換え、実行中スレッドに変更を見せたい。単純なbooleanフラグに付ける候補は？ A：volatile / B：StringBuilder / C：transient。正解はAです。volatileは可視性を保証しますが、カウンターの加算にはAtomicIntegerやsynchronizedなどを使います。"}
    ],
    quiz:{question:"複数スレッドからcount++を安全に実行したい。単純なカウンター用途に適したものは？",choices:["volatile int","AtomicInteger","String"],answer:"AtomicInteger",explanation:"AtomicIntegerのincrementAndGet()は原子的に更新できます。volatileだけではcount++全体は保護されません。"},
    takeaway:"synchronizedはロックによる排他制御、volatileは値の可視性、AtomicIntegerは単一変数の原子的更新を担う。Spring Singleton Beanでは共有フィールドを安易に持たず、共有状態を最小化する。"
  }


  ,{
    day:"DAY 23", title:"ExecutorServiceとスレッドプール", category:"Java応用", time:"15分",
    date:"2026-12-23",
    summary:"スレッドを毎回作るのではなく再利用する仕組みを理解し、ExecutorService・submit・Future・shutdownをWeb APIの処理と結びつけて学ぶ。",
    keywords:"ExecutorService スレッドプール ThreadPoolExecutor submit Future shutdown awaitTermination マルチスレッド Spring Web API",
    sections:[
      {h:"学習履歴：2026年12月23日",p:"DAY 23。前回の排他制御に続き、複数の仕事をどのスレッドに実行させるかを管理する方法を学びます。"},
      {h:"1. なぜスレッドを管理するのか",p:"処理のたびにnew Thread()でスレッドを作ると、生成・破棄のコストがかかり、同時実行数が増えたときにOSやメモリへ負荷がかかります。スレッドプールは、あらかじめ用意したスレッドを複数のタスクで再利用する仕組みです。"},
      {h:"2. ExecutorServiceとは",p:"ExecutorServiceはタスクの投入、実行、終了を管理するインターフェースです。呼び出し側は「どのスレッドで動かすか」を直接管理せず、実行したい処理を渡します。",code:"ExecutorService executor = Executors.newFixedThreadPool(4);\n\nexecutor.execute(() -> {\n    System.out.println(\"バックグラウンド処理\");\n});\n\nexecutor.shutdown();"},
      {h:"3. submit()とFuture",p:"submit()はタスクを投入し、結果や完了状態を表すFutureを返します。get()を呼ぶと結果が返るまで待機します。すぐget()すると呼び出し元が待つため、複数タスクを先に投入してから結果を回収します。",code:"Future<String> future = executor.submit(() -> {\n    return callExternalApi();\n});\n\n// 必要なタイミングで結果を取得（未完了なら待つ）\nString result = future.get();"},
      {h:"4. スレッドプールの大きさ",p:"スレッド数を大きくすれば常に速くなるわけではありません。CPU計算中心の処理と、DB・HTTPなどのI/O待ちが多い処理では適切な設計が異なります。キューが無制限だとタスクがたまり続ける可能性もあるため、最大スレッド数・キュー容量・拒否ポリシーを検討します。"},
      {h:"5. 終了処理：shutdown",p:"shutdown()は新しいタスクの受付を止め、投入済みタスクの実行を続けます。shutdownNow()は実行中タスクへの割り込みを試みますが、必ず即時停止できるわけではありません。アプリケーション終了時にExecutorを適切に閉じる設計が必要です。",code:"executor.shutdown();\nif (!executor.awaitTermination(10, TimeUnit.SECONDS)) {\n    executor.shutdownNow();\n}"},
      {h:"6. Webアプリ・Springでの利用",p:"APIリクエストの後に時間のかかる帳票生成や通知処理を実行する場合、専用Executorへタスクを渡す設計が考えられます。SpringではThreadPoolTaskExecutorをBeanとして構成し、@Asyncなどから利用できます。ただし、HTTPレスポンス後に実行する処理は失敗時の再実行・監視・永続化も考慮し、重要な業務処理なら単なるメモリ上のタスク投入だけに依存しないようにします。"},
      {h:"7. よくある勘違い・注意点",p:"スレッドプールはタスク数を無制限に処理できる仕組みではありません。Future.get()にはタイムアウト付きのget(timeout, unit)もあります。タスク内の例外はFuture.get()時にExecutionExceptionとして通知されることがあります。また、Executorをstaticで共有する場合も、終了管理と容量設計が必要です。"},
      {h:"8. 理解確認ミニ問題",p:"問題：submit()で投入した処理の結果を後から取得するために返されるものは？ A：Optional / B：Future / C：Stream。正解はBです。Futureは非同期タスクの結果や完了状態を表します。"}
    ],
    quiz:{question:"ExecutorService.submit()が返す、タスクの結果や完了状態を扱うものは？",choices:["Optional","Future","Stream"],answer:"Future",explanation:"Futureは非同期に実行されたタスクの完了状態を確認したり、結果を取得したりするためのインターフェースです。"},
    takeaway:"ExecutorServiceはタスクの実行を管理し、スレッドプールはスレッドを再利用する。スレッド数・キュー容量・タイムアウト・終了処理まで設計して初めて安全に運用できる。"
  }

  ,{
    day:"DAY 24", title:"JVMの仕組み：クラスローダー・メモリ・GC", category:"Java応用", time:"15分",
    date:"2026-12-24",
    summary:"JavaコードがJVMで実行される流れを追い、クラスのロード、ヒープ・スタック・メタスペース、ガベージコレクションの基本を理解する。",
    keywords:"JVM Java Virtual Machine クラスローダー ClassLoader bytecode ヒープ スタック メタスペース GC ガベージコレクション メモリリーク OutOfMemoryError",
    sections:[
      {h:"学習履歴：2026年12月24日",p:"DAY 24。これまで学んだJavaコードが、実行時にJVMの中でどう扱われるかを学びます。"},
      {h:"1. Javaコードが実行されるまで",p:"Javaのソースコード（.java）はjavacでバイトコード（.class）へコンパイルされます。JVMはそのバイトコードを読み込み、実行環境に合わせて実行します。実行中によく使われるコードはJITコンパイラによって機械語へコンパイルされることもあります。",code:"// Hello.java\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello Java\");\n    }\n}\n\n// コンパイル：javac Hello.java\n// 実行：java Hello"},
      {h:"2. クラスローダー：クラスを読み込む",p:"ClassLoaderは、必要になったクラスのバイトコードを見つけ、JVMが扱えるClass情報として読み込みます。一般的には親へ委譲して探す仕組み（親委譲）が使われます。ロード後には検証・準備・解決などのリンク処理、クラス初期化が続きます。",code:"Class<?> type = UserService.class;\nClassLoader loader = type.getClassLoader();\nSystem.out.println(loader);"},
      {h:"3. JVMのメモリ領域：ヒープとスタック",p:"ヒープはスレッド間で共有され、オブジェクトや配列が割り当てられる領域です。一方、各スレッドには独立したJVMスタックがあり、メソッド呼び出しごとのスタックフレーム、ローカル変数、計算途中の値などを管理します。参照型のローカル変数はスタックフレームに置かれ、その参照先オブジェクトは通常ヒープにあります。",code:"public void register() {\n    int count = 1;              // ローカル変数\n    User user = new User();     // オブジェクトは通常ヒープ上\n}"},
      {h:"4. メタスペース：クラスのメタデータ",p:"HotSpot JVMでは、クラスの構造などのメタデータは主にネイティブメモリ上のメタスペースで管理されます。ヒープとは別の領域です。クラスローダーが解放可能になり、そのローダーが定義したクラスも不要になると、クラスアンロードによってメタデータが回収される場合があります。"},
      {h:"5. GC：不要になったオブジェクトを回収する",p:"ガベージコレクション（GC）は、アプリケーションから到達できなくなったオブジェクトなどを見つけ、ヒープ領域を再利用できるようにする仕組みです。単に変数のスコープを抜けただけで即座に回収されるわけではなく、実行タイミングはJVMが判断します。",code:"User user = new User();\nuser = null;\n// 他に参照がなければ回収対象になり得る。\n// ただし、この時点で直ちにGCされる保証はない。"},
      {h:"6. 実務：メモリ不足の調査",p:"Webアプリで大量のデータをListに保持し続けたり、staticなMapへ不要なデータを蓄積したりすると、オブジェクトが参照され続けてGCで回収できず、ヒープ使用量が増えることがあります。OutOfMemoryErrorが発生したら、ヒープダンプやGCログ、メモリ使用量の推移を確認し、何がオブジェクトを保持しているか調べます。"},
      {h:"7. よくある勘違い・注意点",p:"JVMは単なるJavaコンパイラではなく、バイトコードを実行する仮想マシンです。すべての変数がヒープに置かれるわけではありません。GCは不要なオブジェクトを回収しますが、ファイル・DB接続などの外部リソースを閉じる代わりにはなりません。OutOfMemoryErrorはヒープだけでなく、メタスペースやネイティブメモリなど別の領域が原因の場合もあります。"},
      {h:"8. 理解確認ミニ問題",p:"問題：通常のJavaオブジェクトや配列が主に割り当てられ、GCの対象になるメモリ領域は？ A：ヒープ / B：JVMスタック / C：メタスペース。正解はAです。ヒープはスレッド間で共有され、オブジェクトや配列が割り当てられます。"}
    ],
    quiz:{question:"通常のJavaオブジェクトや配列が主に割り当てられる領域は？",choices:["ヒープ","JVMスタック","メタスペース"],answer:"ヒープ",explanation:"ヒープはJVMスレッド間で共有され、クラスインスタンスや配列が割り当てられる実行時メモリ領域です。"},
    takeaway:"JVMはバイトコードを実行する仮想マシン。ClassLoaderがクラスを読み込み、ヒープにオブジェクト、各スレッドのスタックに呼び出し情報、メタスペースにクラスのメタデータを管理する。GCは到達不能になったオブジェクトのメモリを再利用する。"
  }
  ,{
    day:"DAY 25", title:"JVMのJITコンパイラと実行性能", category:"Java応用", time:"15分",
    date:"2026-12-25",
    summary:"JVMが実行中にコードの実行状況を分析し、よく使われる処理を機械語へ最適化する仕組みと、性能調査の基本を理解する。",
    keywords:"JVM JIT Just In Time コンパイラ HotSpot インタープリタ バイトコード 階層化コンパイル Tiered Compilation C1 C2 profiling インライン化 code cache 性能計測 warm up",
    sections:[
      {h:"学習履歴：2026年12月25日",p:"DAY 25。前回学んだJVMの実行エンジンを掘り下げ、JITコンパイラがJavaアプリの実行性能を高める仕組みを学びます。"},
      {h:"1. JITコンパイラとは",p:"JITはJust-In-Timeの略で、実行時コンパイルを意味します。Javaのソースコードはjavacでバイトコードになります。JVMは最初からすべてを機械語にするのではなく、まずインタープリタで実行しながら、どのメソッドがよく呼ばれるかなどの情報を集めます。実行頻度が高い処理（ホットスポット）はJITコンパイラがネイティブの機械語へコンパイルし、以降の実行を高速化します。",code:"// Javaソース -> javac -> .class（バイトコード）\n// JVM：バイトコードを実行\n// 頻繁に実行されるメソッド：JITが機械語へコンパイルすることがある"},
      {h:"2. なぜ最初から全部コンパイルしない？",p:"アプリケーションには起動時に一度しか使わない処理も、何度も呼び出される処理もあります。すべてを高度にコンパイルすると、起動時間やコンパイルに使うCPU時間が増えます。そこでJVMは実行状況を観測し、性能向上の効果が大きい処理を優先して最適化します。"},
      {h:"3. 階層化コンパイル（Tiered Compilation）",p:"HotSpot JVMでは階層化コンパイルが一般的に使われます。概念的には、インタープリタで実行・情報収集を始め、軽い最適化を行うコンパイラ（C1）、さらに実行プロファイルを活用する高度な最適化（C2）へ進むことがあります。これにより、起動直後の応答性と、長時間実行したときのピーク性能の両方を狙います。実際の段階や判断はJVMのバージョン・設定・実行状況に依存します。"},
      {h:"4. JITが行う最適化の例",p:"代表例がインライン化です。小さなメソッド呼び出しを呼び出し元へ展開し、呼び出しのオーバーヘッドを減らしたり、その先の最適化を可能にしたりします。また、実行時の型情報などを使って、実際のコードに合わせた最適化を行う場合があります。最適化した前提が崩れた場合、JVMはコンパイル済みコードを無効化して再び最適化することもあります。"},
      {h:"5. 実務：起動直後とウォームアップ後の違い",p:"Spring BootなどのWebアプリでは、起動直後と一定時間リクエストを処理した後で応答時間が異なることがあります。JITによる最適化やキャッシュの温まり方などが影響するためです。性能試験では、ウォームアップ時間を設け、同じ条件・十分なリクエスト数で測定します。ただし、遅さの原因が必ずJITとは限りません。DB、ネットワーク、ロック競合、GCなども切り分けます。"},
      {h:"6. 実行状況を観察する",p:"HotSpot JVMでは診断用オプションでコンパイルの様子を確認できます。例えば-XX:+PrintCompilationは、メソッドがJITコンパイルされたときの情報を出力します。診断オプションの利用可否や出力形式はJDKディストリビューション・バージョンによって異なるため、対象環境で確認してください。",code:"java -XX:+PrintCompilation -jar app.jar\n\n// 出力例のイメージ：\n// コンパイルID  コンパイルレベル  クラス・メソッド名"},
      {h:"7. よくある勘違い・注意点",p:"JITはJavaコード全体を起動時に一度だけ機械語へ変換する仕組みではありません。すべてのメソッドが必ずJITコンパイルされるわけでもありません。JITを無効化したり閾値を変更したりすれば必ず速くなる、ということもありません。性能改善では先に測定し、CPUプロファイルやスレッドダンプ、GCログ、DB時間などからボトルネックを特定します。"},
      {h:"8. 理解確認ミニ問題",p:"問題：JVMがJITコンパイルを行う主な狙いは？ A：すべてのクラスを削除する / B：頻繁に実行される処理を機械語へ最適化して高速化する / C：DB接続を自動生成する。正解はBです。実行状況を分析し、性能上重要なコードを選んでコンパイルします。"}
    ],
    quiz:{question:"JVMがJITコンパイルを行う主な狙いは？",choices:["すべてのクラスを削除する","頻繁に実行される処理を機械語へ最適化して高速化する","DB接続を自動生成する"],answer:"頻繁に実行される処理を機械語へ最適化して高速化する",explanation:"JVMは実行中の情報を集め、ホットスポットとなった処理をネイティブコードへコンパイルして実行性能を高めます。"},
    takeaway:"JITは実行時にホットスポットを見つけて機械語へ最適化する仕組み。階層化コンパイルは起動時の応答性と長時間実行時の性能を両立させる。性能調査ではウォームアップを考慮し、必ず測定してから改善する。"
  }
,
  {
  "day": "DAY 26",
  "title": "クラスパス・JAR・Maven依存関係の仕組み",
  "category": "Java応用",
  "time": "15分",
  "summary": "コンパイル時と実行時の依存関係を区別し、ClassNotFoundExceptionやNoSuchMethodErrorの原因を切り分ける。",
  "keywords": "2026-12-26 ClassLoader classpath クラスパス JAR WAR Maven dependency scope Payara Spring ClassNotFoundException NoClassDefFoundError NoSuchMethodError",
  "sections": [
    {
      "h": "学習履歴：2026年12月26日",
      "p": "DAY 26。JVMの知識を依存ライブラリの配置と実行時の障害調査につなげます。"
    },
    {
      "h": "1. クラスパスとは",
      "p": "Classpath（クラスパス）はクラスを探す場所の一覧です。JAR（Java Archive、ジャバアーカイブ）はクラスやリソースをまとめたZIP形式のファイルです。クラスローダーは指定された場所から必要なクラスを探します。",
      "code": "java -cp \"target/classes:lib/*\" com.example.Main\n# Windowsでは区切り文字を ; にする"
    },
    {
      "h": "2. Mavenの役割",
      "p": "Dependency（ディペンデンシー）は依存関係。Mavenはpom.xmlに記述されたライブラリと推移的依存関係を解決します。コンパイルに成功しても、実行環境に必要なJARがなければ動作しません。",
      "code": "<dependency>\n  <groupId>com.fasterxml.jackson.core</groupId>\n  <artifactId>jackson-databind</artifactId>\n  <version>${jackson.version}</version>\n</dependency>"
    },
    {
      "h": "3. scopeの違い",
      "p": "Scope（スコープ）は適用範囲。compileは通常のコンパイル・実行用、providedは実行環境が提供する前提、runtimeは実行時用、testはテスト用です。providedのライブラリは通常WARのWEB-INF/libに含まれません。"
    },
    {
      "h": "4. 実務：PayaraとSpring Boot",
      "p": "WAR（Web Application Archive）はWebアプリの配布形式。PayaraではWEB-INF/classesとWEB-INF/libに加え、サーバー側のクラスローダーも関係します。Spring Bootの実行可能JARでは通常BOOT-INF/classesとBOOT-INF/libを専用ローダーが扱います。単純なJARは依存JARを自動的に内包しません。",
      "code": "jar tf target/app.war\nmvn dependency:tree\nmvn dependency:tree -Dincludes=com.fasterxml.jackson.core:jackson-databind"
    },
    {
      "h": "5. エラーの切り分け",
      "p": "ClassNotFoundExceptionは明示的なクラス読み込みで見つからない場合。NoClassDefFoundErrorは実行時に必要なクラス定義を利用できない場合や初期化失敗後など。NoSuchMethodErrorは実行時のクラスに期待したメソッドが存在しない場合で、バージョン不整合が典型です。",
      "code": "Class.forName(\"com.example.Missing\");\n// クラスが見つからなければClassNotFoundException"
    },
    {
      "h": "6. 実行時の読み込み元を確認",
      "p": "Java 9以降のHotSpotではクラス読み込みログを確認できます。Mavenの依存ツリーだけでなく、実際にデプロイされた成果物とサーバー側のライブラリを確認します。ログ量には注意してください。",
      "code": "java -Xlog:class+load=info -jar app.jar"
    },
    {
      "h": "7. 注意点と理解確認",
      "p": "Mavenで取得したJARが必ず実行時に使われるわけではありません。同名クラスでも定義したクラスローダーが異なれば別の型です。問題：コンパイル成功後、実行時にNoSuchMethodErrorが出たら何を確認する？ 答え：実際に読み込まれたライブラリのバージョンと依存関係の競合。"
    }
  ],
  "takeaway": "Mavenは依存関係を解決し、クラスローダーは実行時にクラスを読み込む。依存ツリー、配布物、実行時の読み込み元を分けて調査する。"
},
{
  "day": "DAY 27",
  "title": "Beanのライフサイクルとスコープ",
  "category": "実務・Spring",
  "time": "15分",
  "summary": "Beanの生成・共有・破棄の仕組みをSpringとJakarta CDIで学ぶ。",
  "keywords": "2026-12-28 Bean Scope Lifecycle Singleton Prototype RequestScoped SessionScoped ApplicationScoped PostConstruct PreDestroy Payara Spring",
  "sections": [
    {
      "h": "学習履歴",
      "p": "2026年12月28日。DIの応用としてBeanの生存期間と共有範囲を学ぶ。"
    },
    {
      "h": "1. 基本用語",
      "p": "Scope（スコープ）は範囲、Lifecycle（ライフサイクル）は生成から破棄までの流れ。Singleton（シングルトン）は単一のもの、Prototype（プロトタイプ）は原型。"
    },
    {
      "h": "2. Springのスコープ",
      "p": "singletonはBean定義ごと・コンテナごとに原則1個。prototypeはコンテナから取得するたびに新規生成。Web対応コンテキストのrequestはHTTPリクエストごと、sessionはHTTPセッションごと。"
    },
    {
      "h": "3. ライフサイクル",
      "p": "一般的には生成、依存性注入、初期化、利用、破棄の順。通常のsingletonは起動時に生成されることが多いが遅延初期化もある。prototypeの破棄コールバックはSpringが自動管理しない。",
      "code": "@Component\nclass ExampleBean {\n    @PostConstruct\n    void init() { System.out.println(\"init\"); }\n    @PreDestroy\n    void close() { System.out.println(\"close\"); }\n}"
    },
    {
      "h": "4. Web APIの共有状態",
      "p": "Singleton Serviceに申込IDなどをフィールドとして保存すると並行リクエストで上書きされる危険がある。引数やローカル変数を使う。共有オブジェクト自体の安全性は別途必要。",
      "code": "@Service\nclass ApplicationService {\n    public void register(String applicationId) {\n        // 引数を使って登録処理を行う\n    }\n}"
    },
    {
      "h": "5. PayaraとJakarta CDI",
      "p": "@ApplicationScopedはアプリケーション、@RequestScopedはリクエスト、@SessionScopedはセッションに対応する。@Dependentは注入先などのライフサイクルに従う疑似スコープで、Springのprototypeとは異なる。通常スコープではクライアントプロキシが利用される。",
      "code": "@RequestScoped\npublic class RequestContext {\n    private String applicationId;\n    public void setApplicationId(String id) {\n        this.applicationId = id;\n    }\n}"
    },
    {
      "h": "6. 異なるスコープの注入",
      "p": "Springのsingletonにprototypeを直接注入すると通常は生成時の1個を保持する。毎回取得したい場合はObjectProviderなどを利用する。requestスコープを長寿命Beanから利用する場合はスコープ付きプロキシなどを利用する。",
      "code": "@Service\nclass JobService {\n    private final ObjectProvider<Job> jobs;\n    JobService(ObjectProvider<Job> jobs) {\n        this.jobs = jobs;\n    }\n    void run() { jobs.getObject().execute(); }\n}\n// Jobはprototypeとして登録する"
    },
    {
      "h": "7. Kubernetesでの注意",
      "p": "Podごとに通常は別のJVMとコンテナが存在する。singletonのフィールドはPod間で共有されない。共有状態はDBやRedisなどを検討する。強制終了時は破棄コールバックが実行されない場合もある。"
    },
    {
      "h": "8. 理解確認",
      "p": "問題：singletonにprototypeを直接注入すると呼び出しごとに新しいBeanになるか？ 答え：ならない。ObjectProviderなどで必要時に取得する。問題：singletonならスレッドセーフか？ 答え：保証されない。"
    }
  ],
  "takeaway": "スコープは共有範囲、ライフサイクルは生成から破棄まで。Serviceには原則としてリクエスト固有の可変状態を持たせない。"
},
{
  "day": "DAY 28",
  "title": "AOPとプロキシ：@Transactionalが動く仕組み",
  "category": "実務・Spring",
  "time": "15分",
  "summary": "メソッド呼び出しを仲介するプロキシと、トランザクションやログを共通化するAOPを理解する。",
  "keywords": "AOP Aspect Proxy プロキシ Advice Pointcut Transactional self invocation CDI Payara 2026-12-29",
  "sections": [
    {
      "h": "学習履歴：2026年12月29日",
      "p": "DAY 28。Beanのスコープに続き、コンテナが管理するオブジェクトへの呼び出しに共通処理を追加する仕組みを学びます。"
    },
    {
      "h": "1. AOPとは",
      "p": "Aspect-Oriented Programming（アスペクト・オリエンテッド・プログラミング）はアスペクト指向プログラミング。Aspectは側面、Proxy（プロキシ）は代理という意味です。ログ、認可、トランザクションなど複数の業務処理に共通する横断的関心事を分離します。"
    },
    {
      "h": "2. 代理オブジェクトを自作する",
      "p": "呼び出し元が代理を経由すると、本体の前後に処理を追加できます。以下は仕組みを説明する手動のラッパーです。",
      "code": "interface Task { void run(); }\nclass LoggingTask implements Task {\n    private final Task target;\n    LoggingTask(Task target) { this.target = target; }\n    public void run() {\n        System.out.println(\"start\");\n        try { target.run(); }\n        finally { System.out.println(\"end\"); }\n    }\n}\n// メソッド内で実行\nTask task = new LoggingTask(() -> System.out.println(\"work\"));\ntask.run();"
    },
    {
      "h": "3. Spring AOPの用語",
      "p": "Advice（アドバイス）は追加する処理、Pointcut（ポイントカット）は適用対象の選択条件、Join Point（ジョインポイント）は処理を挿入できる実行箇所、Aspectはそれらをまとめたものです。Spring AOPのJoin Pointはメソッド実行です。"
    },
    {
      "h": "4. @Transactionalの仕組み",
      "p": "トランザクション管理が有効なSpringでは、対象Beanへの呼び出しをプロキシが仲介します。必要に応じてトランザクションを開始し、業務処理の結果に応じてコミットまたはロールバックします。通常の既定設定ではRuntimeExceptionやErrorがロールバック対象で、チェック例外は設定により対象にできます。",
      "code": "@Service\nclass RegistrationService {\n    private final ApplicationRepository repository;\n    RegistrationService(ApplicationRepository repository) {\n        this.repository = repository;\n    }\n    @Transactional\n    public void register(Application application) {\n        repository.save(application);\n        throw new IllegalStateException(\"登録失敗\");\n    }\n}"
    },
    {
      "h": "5. 自己呼び出しの落とし穴",
      "p": "Springの通常のプロキシ方式では、同一オブジェクト内のthisによる呼び出しは代理を通りません。外側にトランザクションがなければ、内側のアノテーションだけでは開始されません。外側に既存のトランザクションがあれば、その処理は継続し得ます。",
      "code": "@Service\nclass RegistrationService {\n    public void execute() {\n        this.save(); // プロキシを経由しない\n    }\n    @Transactional\n    public void save() { /* DB更新 */ }\n}"
    },
    {
      "h": "6. 改善方法と実務",
      "p": "トランザクション境界を別の管理対象Beanへ分離し、注入した参照から呼び出します。申込情報と履歴のDB登録を同じトランザクションで扱う場合に役立ちます。ただし外部HTTP APIやメール送信はDBロールバックで取り消せません。",
      "code": "@Service\nclass RegistrationService {\n    private final RegistrationWriter writer;\n    RegistrationService(RegistrationWriter writer) {\n        this.writer = writer;\n    }\n    public void execute() { writer.save(); }\n}\n@Service\nclass RegistrationWriter {\n    @Transactional\n    public void save() { /* DB更新 */ }\n}"
    },
    {
      "h": "7. プロキシの種類とPayara",
      "p": "JDK Dynamic Proxyはインターフェースを利用し、CGLIBはサブクラスを生成します。後者ではfinalクラスやfinalメソッド、privateメソッドに制約があります。Jakarta EEのPayaraでもCDI Interceptorやjakarta.transaction.Transactionalが共通処理を担いますが、Springのプロキシ規則をそのまま適用せず、仕様と実行環境を確認します。"
    },
    {
      "h": "8. テストと注意点",
      "p": "newで作ったServiceの単体テストでは通常Springのトランザクション処理は働きません。ロールバックを検証するにはコンテナと実際のDBを利用する統合テストが必要です。テスト自体の自動ロールバックで不具合を隠さないようにします。"
    },
    {
      "h": "9. 理解確認",
      "p": "問題：同じクラスのthis.save()に付いた@Transactionalは通常のSpringプロキシで適用されるか？ 答え：その呼び出しでは適用されません。問題：外部APIの成功もDBロールバックで取り消せるか？ 答え：通常は取り消せません。"
    },
    {
      "h": "参考資料",
      "p": "Spring Framework公式：Proxying Mechanisms — https://docs.spring.io/spring-framework/reference/core/aop/proxying.html"
    }
  ],
  "takeaway": "AOPは共通処理を分離し、Springのプロキシは呼び出しを仲介する。アノテーションだけでなく、どの参照を通って呼び出されるかを意識する。"
},
{
  "day": "DAY 29",
  "title": "トランザクションの伝播と分離レベル",
  "category": "実務・Spring",
  "time": "15分",
  "summary": "REQUIREDとREQUIRES_NEWの違い、ACID、DBの分離レベルを申込APIの例で理解する。",
  "keywords": "2026-12-30 Transaction Propagation Isolation ACID REQUIRED REQUIRES_NEW NESTED rollback JDBC Payara Spring ロック ダーティリード ファントムリード",
  "sections": [
    {
      "h": "学習履歴",
      "p": "2026年12月30日（DAY 29）"
    },
    {
      "h": "1. トランザクションとACID",
      "p": "Transaction（トランザクション）は取引・一連の処理。申込情報と履歴の登録を一つの単位として扱う。ACIDはAtomicity（原子性：全部成功か全部取消）、Consistency（整合性：制約を守る）、Isolation（分離性：並行処理の干渉を制御）、Durability（永続性：確定した結果を保持）の頭文字。業務上の整合性には適切な制約や実装も必要。",
      "code": "connection.setAutoCommit(false);\ntry {\n    insertApplication(connection);\n    insertHistory(connection);\n    connection.commit();\n} catch (SQLException | RuntimeException e) {\n    connection.rollback();\n    throw e;\n} // JDBCの概念例。接続の解放は別途必要"
    },
    {
      "h": "2. Propagation（プロパゲーション：伝播）",
      "p": "既存のトランザクションがある状態で別のサービスを呼んだとき、同じ処理単位に参加するか、新しく開始するかを決める。Springの既定値REQUIREDは既存の処理単位に参加し、なければ開始する。REQUIRES_NEWは外側を一時停止し、独立した処理単位を開始する。",
      "code": "// Springの別Beanをプロキシ経由で呼ぶ例\n@Transactional\npublic void register() {\n    applicationRepository.save();\n    auditService.recordAttempt();\n    throw new IllegalStateException(\"失敗\");\n}\n\n// AuditService側\n@Transactional(propagation = Propagation.REQUIRES_NEW)\npublic void recordAttempt() {\n    auditRepository.save();\n}"
    },
    {
      "h": "3. ロールバック結果の違い",
      "p": "上の例で監査処理が正常に確定した後に申込処理が失敗すると、REQUIRES_NEWでは監査記録が残る。REQUIREDなら同じトランザクションなので両方取り消される。独立した監査記録は未確定の申込行に外部キーで依存しない設計にする。内部のREQUIREDがrollback-onlyになった場合、外側で例外を捕捉しても確定できずUnexpectedRollbackExceptionになる場合がある。"
    },
    {
      "h": "4. その他の伝播設定",
      "p": "SUPPORTSは既存があれば参加、MANDATORYは既存が必須、NOT_SUPPORTEDは既存を一時停止して非トランザクション実行、NEVERは既存があればエラー。NESTEDは対応する管理方式でセーブポイントを使う部分ロールバックであり、独立コミットとは異なる。"
    },
    {
      "h": "5. Isolation Level（アイソレーション・レベル：分離レベル）",
      "p": "伝播はメソッド間の処理単位、分離レベルは同時実行する別トランザクション間の見え方を決める。Dirty Read（ダーティリード）は未確定値を読むこと。Non-repeatable Read（ノンリピータブルリード）は同じ行を再読込すると他の確定更新で値が変わること。Phantom Read（ファントムリード）は同じ条件の検索を繰り返すと対象行の集合が変わること。"
    },
    {
      "h": "6. SQL標準の分離レベル",
      "p": "READ_UNCOMMITTEDは3種類の現象を許容し得る。READ_COMMITTEDはダーティリードを防ぐ。REPEATABLE_READはさらに非反復読取を防ぐ。SERIALIZABLEは3種類とも防ぎ、直列実行と等価な結果を保証する。実際のDBは標準より強い保証を提供する場合があり、MVCCやロック、再試行の挙動も異なる。",
      "code": "@Transactional(isolation = Isolation.READ_COMMITTED)\npublic void register() {\n    // DB操作\n}\n// DEFAULTはDB側の既定値を使う"
    },
    {
      "h": "7. 実務：二重申込と同時更新",
      "p": "2つのPodが同時に申込の存在確認を行い、どちらも未登録と判断することがある。SELECTしてからINSERTするだけでは二重登録を防げない。業務キーのUNIQUE制約、条件付きUPDATE、必要に応じた行ロックや楽観ロックを組み合わせる。Javaのsynchronizedだけでは別Podの処理を制御できない。"
    },
    {
      "h": "8. Payara・Jakarta EEとの関係",
      "p": "Jakarta Transactionsではjakarta.transaction.TransactionalとTxTypeを使う。Springと似た伝播設定があるが、Springのisolation属性はJakartaのアノテーションにはない。DBやデータソースの設定を確認する。",
      "code": "@Transactional(Transactional.TxType.REQUIRES_NEW)\npublic void recordAttempt() {\n    // Jakarta EEの管理対象Beanで実行\n}"
    },
    {
      "h": "9. 注意点",
      "p": "REQUIRES_NEWは追加のDB接続を必要とする場合があり、接続プール枯渇やロック待ちに注意。外部HTTP通信を長いDBトランザクション内で行うと接続やロックの保持時間が延びる。DBロールバックでは外部APIの処理は取り消せない。既存トランザクションに参加すると内側の分離レベル指定は通常そのまま適用されない。"
    },
    {
      "h": "10. 理解度チェック",
      "p": "Q1: 外側の失敗でも監査記録を残す伝播設定は？ A: REQUIRES_NEW（内側が確定済みの場合）。Q2: 未コミット値を読む現象は？ A: Dirty Read。Q3: 別Podの二重登録をsynchronizedだけで防げるか？ A: 防げない。DB制約などが必要。"
    },
    {
      "h": "参考資料",
      "p": "Spring公式 Transaction Propagation: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html"
    }
  ],
  "takeaway": "伝播はトランザクションの境界、分離レベルは並行処理の見え方。DB制約・ロック・接続プールも含めて設計する。"
}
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
    <div class="takeaway"><b>KEY TAKEAWAY</b><p>${item.takeaway}</p></div></div>`;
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