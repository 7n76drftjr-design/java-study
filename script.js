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