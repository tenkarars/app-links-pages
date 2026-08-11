import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="message-panel" aria-labelledby="page-title">
        <p className="eyebrow">tenkarars</p>
        <h1 id="page-title">アプリを開く</h1>
        <p className="summary">
          対応するiOSアプリがインストールされていない場合に表示される案内ページです。
        </p>
        <nav className="link-list" aria-label="アプリ一覧">
          <Link href="/open/offline-map">オフライン登山地図</Link>
          <Link href="/open/amagumo">AMAGUMO 雨量プレビュー</Link>
        </nav>
        <p className="privacy-note">
          地図の表示位置や位置情報は、このWebサイトへ送信されません。
        </p>
      </section>
    </main>
  );
}
