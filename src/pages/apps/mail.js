import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {HQ, HQPage} from '../../components/HQShell';

// ★下書き（2026-11-03）。Google の OAuth 審査で「アプリのホームページ」として読まれる。
//   ⚠ 同意画面のアプリ名とこのページの名前を一致させる（APP_NAME）。
//   ⚠ お客様の会社名・案件名を書かない（公開のページで、アプリは全社で1つを共用する）。
//   ⚠ アプリが実際にしていることと食い違わせない（権限・鍵の置き場所・HirameQ を通らないこと）。

const APP_NAME = 'HirameQ 業務アプリ メール通知';

const flow = [
  ['業務アプリが知らせを作る', '在庫が発注点を下回った、などの出来事を、お客様の PC で動く HirameQ の業務アプリが見つけます。'],
  ['お客様のメールから送る', '業務アプリが、お客様ご自身のメールアカウント（Gmail・Google Workspace・社内のメールサーバーなど）から、設定した宛先へお知らせのメールを送ります。'],
  ['HirameQ を通らない', 'メールの中身も、ログインの情報も、HirameQ のサーバーには送られません。お客様の PC から、お客様のメールの仕組みへ直接送られます。'],
];

const google = [
  ['求める権限', 'メールの送信（gmail.send）だけです。受け取ったメールを読む・探す・消す権限は求めません。'],
  ['使い道', 'お客様が業務アプリで決めた宛先へ、業務アプリが作るお知らせを送るためだけに使います。'],
  ['保存する場所', 'Google から受け取るログインの情報は、業務アプリを動かしているお客様の PC の中にだけ、Windows の暗号化の仕組みで守って保存します。'],
  ['取り消し', 'Google アカウントの「サードパーティ製のアプリとサービス」から、いつでも取り消せます。業務アプリの設定の窓からもログアウトできます。'],
];

const p = { fontSize: 15, color: HQ.sub, lineHeight: 2, marginTop: 14 };

export default function MailApp() {
  return (
    <HQPage current="services">
      <Head>
        <title>{APP_NAME} | 合同会社HirameQ</title>
        <meta name="description" content="HirameQ の業務アプリが、お客様ご自身のメールから、在庫の知らせなどのメールを送る機能の説明。"/>
      </Head>

      <section style={{ background: HQ.bgAlt, borderBottom: `1px solid ${HQ.line}` }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '64px 40px 56px' }}>
          <div style={{ fontSize: 12, color: HQ.sub, marginBottom: 12 }}>
            <Link to="/" className="hq-link">ホーム</Link>
            <span style={{ margin: '0 10px', color: HQ.line }}>/</span>
            <Link to="/services/" className="hq-link">サービス</Link>
            <span style={{ margin: '0 10px', color: HQ.line }}>/</span>
            <span style={{ color: HQ.ink }}>メール通知</span>
          </div>
          <div className="hq-eyebrow">APP</div>
          <h1 className="hq-h1" style={{ marginTop: 14, fontSize: 40 }}>{APP_NAME}</h1>
          <p style={{ ...p, maxWidth: 760 }}>
            HirameQ がお客様の事務所の PC 向けに作る業務アプリ（在庫・入出荷・検品など）には、
            大事な出来事をメールでお知らせする機能があります。このページは、その機能が何をするのかを説明します。
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '64px 40px 24px' }}>
        <div className="hq-eyebrow">HOW IT WORKS</div>
        <h2 className="hq-h2" style={{ marginTop: 14, fontSize: 26 }}>しくみ</h2>
        <div className="hq-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 24 }}>
          {flow.map(([t, d], i) => (
            <div key={t} style={{ padding: 24, border: `1px solid ${HQ.line}`, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: HQ.blue, fontWeight: 700 }}>{i + 1}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 8 }}>{t}</div>
              <p style={{ ...p, fontSize: 13, marginTop: 10 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 40px 24px' }}>
        <div className="hq-eyebrow">GOOGLE</div>
        <h2 className="hq-h2" style={{ marginTop: 14, fontSize: 26 }}>Google アカウントで送る場合</h2>
        <p style={p}>
          Gmail・Google Workspace をお使いの場合は、業務アプリの設定の窓で「Google でログイン」を押し、
          ご自身の Google アカウントで「メールの送信」を許可していただくと、そのアカウントからお知らせを送ります。
        </p>
        <dl style={{ marginTop: 16 }}>
          {google.map(([k, v]) => (
            <div key={k} style={{ padding: '14px 0', borderTop: `1px solid ${HQ.line}` }}>
              <dt style={{ fontSize: 14, fontWeight: 700, color: HQ.ink }}>{k}</dt>
              <dd style={{ ...p, marginTop: 6, marginLeft: 0, fontSize: 14 }}>{v}</dd>
            </div>
          ))}
        </dl>
        <p style={{ ...p, color: HQ.ink, fontWeight: 600 }}>
          Google API から受け取った情報の使用と他のアプリへの転送は、限定的使用の要件を含む
          Google API サービスのユーザーデータに関するポリシーに従います。
        </p>
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 40px 96px' }}>
        <div style={{ padding: 28, border: `1px solid ${HQ.line}`, borderRadius: 8, background: HQ.bgAlt }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>関連するページ</div>
          <p style={{ ...p, marginTop: 10 }}>
            <Link to="/privacy/" style={{ color: HQ.blue }}>プライバシーポリシー</Link>
            <span style={{ margin: '0 12px', color: HQ.line }}>|</span>
            <Link to="/contact/" style={{ color: HQ.blue }}>お問い合わせ</Link>
          </p>
          <p style={{ ...p, fontSize: 13 }}>
            この機能は、HirameQ が業務アプリを納めたお客様だけがお使いになれます。一般には提供していません。
          </p>
        </div>
      </section>
    </HQPage>
  );
}
