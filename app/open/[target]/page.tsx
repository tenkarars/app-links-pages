import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const offlineMapStoreURL =
  "https://apps.apple.com/jp/app/id6778970928";

type Target = "offline-map";

interface TargetContent {
  eyebrow: string;
  title: string;
  summary: string;
}

const content: Record<Target, TargetContent> = {
  "offline-map": {
    eyebrow: "オフライン登山地図",
    title: "アプリが開きませんでした",
    summary:
      "オフライン登山地図がインストールされていない場合は、App Storeから入手できます。",
  },
};

function isTarget(value: string): value is Target {
  return value === "offline-map";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ target: string }>;
}): Promise<Metadata> {
  const { target } = await params;
  if (!isTarget(target)) {
    return {};
  }

  return {
    title: `${content[target].eyebrow}を開く`,
    description: content[target].summary,
  };
}

export default async function OpenAppPage({
  params,
}: {
  params: Promise<{ target: string }>;
}) {
  const { target } = await params;
  if (!isTarget(target)) {
    notFound();
  }

  const targetContent = content[target];

  return (
    <main className="page-shell">
      <section className="message-panel" aria-labelledby="page-title">
        <p className="eyebrow">{targetContent.eyebrow}</p>
        <h1 id="page-title">{targetContent.title}</h1>
        <p className="summary">{targetContent.summary}</p>

        <a className="store-link" href={offlineMapStoreURL}>
          App Storeで見る
        </a>

        <Link className="secondary-link" href="/">
          アプリ一覧へ戻る
        </Link>

        <p className="privacy-note">
          このページは位置情報を取得せず、URLにも位置情報を含めません。
        </p>
      </section>
    </main>
  );
}
