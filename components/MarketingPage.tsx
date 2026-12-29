"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Figure } from "@/components/Figure";
import { Header } from "@/components/Header";
import { Lightbox } from "@/components/Lightbox";
import { PurchaseChannels } from "@/components/PurchaseChannels";
import { StarMark, Walkers } from "@/components/StarMark";
import {
  author,
  backCover,
  book,
  chapterTwelveClose,
  credits,
  debates,
  amazonKdpUrl,
  appleBooksUrl,
  galleryImages,
  googlePlayUrl,
  images,
  pubuUrl,
  parts,
  preface,
  quotes,
  stats,
  type BookImage,
} from "@/lib/content";

export function MarketingPage() {
  const [activeImage, setActiveImage] = useState<BookImage | null>(null);
  const [partId, setPartId] = useState(parts[0].id);
  const [openChapter, setOpenChapter] = useState(parts[0].chapters[0].id);
  const [debateId, setDebateId] = useState(debates[0].id);
  const [roundIndex, setRoundIndex] = useState(0);

  const activePart = useMemo(
    () => parts.find((part) => part.id === partId) ?? parts[0],
    [partId],
  );
  const activeDebate = useMemo(
    () => debates.find((item) => item.id === debateId) ?? debates[0],
    [debateId],
  );
  const activeRound = activeDebate.rounds[roundIndex] ?? activeDebate.rounds[0];

  return (
    <div id="top" className="flex min-h-full flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-white focus:px-3 focus:py-2"
      >
        跳到主要內容
      </a>
      <Header />
      <main id="main">
        <section className="relative overflow-hidden bg-brand text-cream">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#1a335c]/40 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="text-sm tracking-[0.28em] text-cream/80">
                op.19　官方介紹
              </p>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-[3.4rem]">
                <span className="block">基督徒的怪異行為</span>
                <span className="block">和瘋狂想法</span>
              </h1>
              <div className="rule my-6 max-w-md" />
              <p className="font-serif text-xl leading-9 text-cream/95 sm:text-2xl">
                {book.subtitle}
              </p>
              <p className="mt-4 text-base text-cream/80">
                {book.author}　{book.authorEn}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-sm border border-white/15 bg-white/10 px-3 py-3"
                  >
                    <p className="font-serif text-sm font-semibold leading-6 sm:text-base">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-cream/70">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <div className="grid max-w-md gap-3">
                  <a
                    href={googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-cream px-6 py-3 text-center text-sm font-medium text-brand-ink transition hover:bg-white"
                  >
                    Google Play 圖書已上架，前往購買
                  </a>
                  <a
                    href={amazonKdpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-cream px-6 py-3 text-center text-sm font-medium text-brand-ink transition hover:bg-white"
                  >
                    Amazon KDP 已上架，前往購買
                  </a>
                  <a
                    href={pubuUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-cream px-6 py-3 text-center text-sm font-medium text-brand-ink transition hover:bg-white"
                  >
                    Pubu 已上架，前往購買
                  </a>
                  <a
                    href={appleBooksUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-cream px-6 py-3 text-center text-sm font-medium text-brand-ink transition hover:bg-white"
                  >
                    Apple Books 已上架，前往購買
                  </a>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href="#chapters"
                    className="inline-flex items-center justify-center rounded-full border border-cream/50 px-6 py-3 text-sm font-medium text-cream transition hover:bg-white/10"
                  >
                    探索全書架構
                  </a>
                  <a
                    href="#debates"
                    className="inline-flex items-center justify-center rounded-full border border-cream/50 px-6 py-3 text-sm font-medium text-cream transition hover:bg-white/10"
                  >
                    直球對決試讀
                  </a>
                </div>
              </div>
            </div>
            <div className="book-stage flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => setActiveImage(images.coverFront)}
                className="book-3d w-[min(78vw,320px)] overflow-hidden rounded-[2px] bg-[#2b569c]"
                aria-label="放大檢視正面封面"
              >
                <Image
                  src={images.coverFront.src}
                  alt={images.coverFront.alt}
                  width={images.coverFront.width}
                  height={images.coverFront.height}
                  priority
                  className="h-auto w-full"
                  sizes="320px"
                />
              </button>
            </div>
          </div>
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-10 text-cream/90">
            <StarMark className="star-mark text-cream" />
            <Walkers className="mt-4 h-12 w-full max-w-xl text-cream" />
          </div>
        </section>

        <section id="preface" className="scroll-mt-24 bg-paper px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">寫作緣起</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              {preface.title}
            </h2>
            <p className="mt-3 text-sm text-ink-soft">{preface.signed}</p>
            <div className="rule-ink my-8" />

            <div className="space-y-5 text-[1.05rem] leading-8 text-ink">
              {preface.street.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <blockquote className="border-l-2 border-brand pl-4 font-serif text-lg leading-8 text-brand-ink">
                {preface.poemLead}
                <span className="mt-2 block">{preface.poem}</span>
              </blockquote>
            </div>

            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
              <Figure image={images.luceChapel} onOpen={setActiveImage} />
              <div className="space-y-5 text-[1.05rem] leading-8">
                <h3 className="font-serif text-2xl text-brand-ink">東海大學路思義教堂</h3>
                <p>{preface.chapel}</p>
              </div>
            </div>

            <div className="mt-12 space-y-5 text-[1.05rem] leading-8">
              {preface.whyRead.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {preface.longView.map((paragraph) => (
                <p key={paragraph} className="font-serif text-lg leading-8 text-brand-ink">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <Figure image={images.fiveCheckpoints} onOpen={setActiveImage} />
              <div className="space-y-5 text-[1.05rem] leading-8">
                <h3 className="font-serif text-2xl text-brand-ink">五道查核關卡</h3>
                <p>{preface.checkpoints}</p>
                <p>{preface.checkpointsMore}</p>
                <p className="font-serif text-lg text-brand-ink">{preface.closing}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="chapters" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">全書導覽</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              五大部分 × 十二章
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-ink-soft">
              序 ＋ 5 大部分 ＋ 12 章；每章下有編號小節，多數章末有「直球對決：…兩個白眼」。
            </p>
            <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
              {parts.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => {
                    setPartId(part.id);
                    setOpenChapter(part.chapters[0].id);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                    part.id === partId
                      ? "bg-brand text-cream"
                      : "border border-brand/20 bg-paper text-brand-ink hover:border-brand/50"
                  }`}
                >
                  {part.label}
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-sm border border-[rgba(53,102,179,0.14)] bg-paper p-5 sm:p-8">
              <p className="text-sm tracking-wide text-brand">{activePart.label}</p>
              <h3 className="mt-2 font-serif text-2xl leading-9 text-brand-ink">
                {activePart.title}
              </h3>
              {activePart.note ? (
                <p className="mt-3 text-sm leading-7 text-ink-soft">{activePart.note}</p>
              ) : null}
              <div className="mt-6 space-y-3">
                {activePart.chapters.map((chapter) => {
                  const expanded = openChapter === chapter.id;
                  return (
                    <article
                      key={chapter.id}
                      className="overflow-hidden rounded-sm border border-[rgba(53,102,179,0.12)] bg-white"
                    >
                      <button
                        type="button"
                        className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left sm:px-5"
                        aria-expanded={expanded}
                        onClick={() =>
                          setOpenChapter(expanded ? "" : chapter.id)
                        }
                      >
                        <span>
                          <span className="block text-sm text-brand">
                            {chapter.number}
                          </span>
                          <span className="mt-1 block font-serif text-xl text-brand-ink">
                            {chapter.title}
                          </span>
                        </span>
                        <span className="mt-1 text-brand">{expanded ? "−" : "+"}</span>
                      </button>
                      {expanded ? (
                        <div className="border-t border-[rgba(53,102,179,0.1)] px-4 py-5 sm:px-5">
                          <p className="font-serif text-lg leading-8 text-brand-ink">
                            {chapter.opening}
                          </p>
                          <p className="mt-4 leading-8 text-ink">{chapter.summary}</p>
                          {chapter.id === "ch-12" ? (
                            <p className="mt-4 font-serif text-lg leading-8 text-brand-ink">
                              {chapterTwelveClose}
                            </p>
                          ) : null}
                          {chapter.images ? (
                            <div className="mt-6 grid gap-6 sm:grid-cols-2">
                              {chapter.images.map((image) => (
                                <Figure
                                  key={image.src}
                                  image={image}
                                  onOpen={setActiveImage}
                                />
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="debates" className="scroll-mt-24 bg-paper px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">直球對決</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              非基督徒最想翻的白眼
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-ink-soft">
              全書共 11 處「直球對決：…兩個白眼」（第1、2、3、4、5、7、8、9、10、11、12章）。以下摘第 2、3、10 章。
            </p>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div>
                <div className="flex flex-wrap gap-2">
                  {debates.map((debate) => (
                    <button
                      key={debate.id}
                      type="button"
                      onClick={() => {
                        setDebateId(debate.id);
                        setRoundIndex(0);
                      }}
                      className={`rounded-full px-4 py-2 text-sm ${
                        debate.id === debateId
                          ? "bg-brand text-cream"
                          : "border border-brand/20 bg-white text-brand-ink"
                      }`}
                    >
                      {debate.chapter}
                    </button>
                  ))}
                </div>
                <h3 className="mt-5 font-serif text-2xl text-brand-ink">
                  {activeDebate.title}
                </h3>
                <div className="mt-4 flex gap-2">
                  {activeDebate.rounds.map((round, index) => (
                    <button
                      key={round.jabLabel}
                      type="button"
                      onClick={() => setRoundIndex(index)}
                      className={`rounded-full px-4 py-2 text-sm ${
                        index === roundIndex
                          ? "bg-brand-ink text-cream"
                          : "bg-white text-ink-soft"
                      }`}
                    >
                      {round.jabLabel}
                    </button>
                  ))}
                </div>
                <div className="mt-6 space-y-4">
                  <blockquote className="rounded-sm border border-[rgba(53,102,179,0.16)] bg-white p-5">
                    <p className="text-sm tracking-wide text-brand">
                      {activeRound.jabLabel}
                    </p>
                    <p className="mt-2 font-serif text-lg leading-8 text-brand-ink">
                      「{activeRound.jab}」
                    </p>
                  </blockquote>
                  <div className="rounded-sm bg-brand p-5 text-cream">
                    <p className="text-sm tracking-wide text-cream/75">作者回應</p>
                    {activeRound.replies.map((reply) => (
                      <p key={reply} className="mt-3 leading-8">
                        {reply}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <Figure image={images.vendingFather} onOpen={setActiveImage} />
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">圖解與實拍</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              點擊放大，讀完整圖說
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-ink-soft">{book.photoNote}</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image) => (
                <div key={image.src} className="flex justify-center">
                  <Figure image={image} onOpen={setActiveImage} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quotes" className="scroll-mt-24 bg-paper px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">書中金句</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              原文摘句
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {quotes.map((quote) => (
                <blockquote
                  key={quote.text}
                  className="rounded-sm border border-[rgba(53,102,179,0.14)] bg-white p-6 shadow-[0_10px_24px_rgba(26,51,92,0.05)]"
                >
                  <p className="font-serif text-xl leading-9 text-brand-ink">
                    「{quote.text}」
                  </p>
                  <footer className="mt-4 text-sm text-brand">—— {quote.source}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="author" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm tracking-[0.24em] text-brand">關於作者</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              張渝江　{book.authorEn}
            </h2>
            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
              <Figure image={images.authorFlap} onOpen={setActiveImage} />
              <div>
                <p className="text-[1.05rem] leading-8">{author.websiteBio}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {author.lenses.map((lens) => (
                    <div
                      key={lens.title}
                      className="rounded-sm border border-[rgba(53,102,179,0.14)] bg-paper p-4"
                    >
                      <p className="font-serif text-lg text-brand-ink">{lens.title}</p>
                      <p className="mt-2 text-sm leading-7 text-ink-soft">{lens.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Figure image={images.fengjiaTalk} onOpen={setActiveImage} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="specs" className="scroll-mt-24 bg-brand px-4 py-16 text-cream sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <Figure
              image={images.coverBack}
              onOpen={setActiveImage}
              tone="dark"
            />
            <div>
              <p className="text-sm tracking-[0.24em] text-cream/75">封底總覽</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                書籍規格與出版洽詢
              </h2>
              <div className="mt-6 space-y-3 font-serif text-lg leading-8">
                {backCover.questions.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="rule my-6" />
              <div className="space-y-2 leading-8 text-cream/90">
                {backCover.ledger.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-5 leading-8">{backCover.invite}</p>
              <ul className="mt-4 space-y-2 leading-8">
                {backCover.bullets.map((item) => (
                  <li key={item}>・{item}</li>
                ))}
              </ul>
              <p className="mt-5 font-serif text-lg">{backCover.closing}</p>

              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-white/15 bg-white/10 p-4">
                  <dt className="text-sm text-cream/70">ISBN</dt>
                  <dd className="mt-1 font-serif text-xl">{book.isbn}</dd>
                </div>
                <div className="rounded-sm border border-white/15 bg-white/10 p-4">
                  <dt className="text-sm text-cream/70">定價</dt>
                  <dd className="mt-1 font-serif text-xl">{book.price}</dd>
                </div>
                <div className="rounded-sm border border-white/15 bg-white/10 p-4">
                  <dt className="text-sm text-cream/70">出版單位</dt>
                  <dd className="mt-1 font-serif text-xl">{book.publisher}</dd>
                </div>
                <div className="rounded-sm border border-white/15 bg-white/10 p-4">
                  <dt className="text-sm text-cream/70">聯絡電話</dt>
                  <dd className="mt-1 font-serif text-xl">
                    <a href={`tel:${book.phone.replaceAll("-", "")}`} className="underline-offset-4 hover:underline">
                      {book.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-cream/80">{book.priceLabel}</p>
              <p className="mt-2 text-sm text-cream/80">
                {book.firstEdition}　{book.edition}
              </p>
              <div id="purchase" className="mt-8 scroll-mt-24">
                <p className="text-sm tracking-[0.24em] text-cream/75">購書通路</p>
                <h3 className="mt-2 font-serif text-2xl">電子書與紙本書</h3>
                <div className="mt-4">
                  <PurchaseChannels tone="dark" />
                </div>
                <p className="mt-4 text-sm leading-7 text-cream/80">
                  {book.purchaseNote}
                </p>
                <p className="mt-4 rounded-sm border border-white/20 bg-white/10 px-4 py-3 text-sm leading-7">
                  {book.donationNote}
                </p>
              </div>
              <div className="mt-6 grid gap-2 text-sm text-cream/80 sm:grid-cols-2">
                {credits.map((item) => (
                  <p key={item.label}>
                    {item.label}：{item.value}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-ink px-4 py-10 text-cream/85 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-xl text-cream">{book.title}</p>
            <p className="mt-2 text-sm">{book.subtitle}</p>
            <p className="mt-3 text-sm">{book.copyright}</p>
            <p className="text-sm">{book.copyrightEn}</p>
          </div>
          <div className="text-sm leading-7">
            <p>ISBN {book.isbn}</p>
            <p>
              {book.publisher}　{book.phone}
            </p>
            <p>
              <a
                href={googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Google Play 圖書已上架，前往購買
              </a>
            </p>
            <p>
              <a
                href={amazonKdpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Amazon KDP 已上架，前往購買
              </a>
            </p>
            <p>
              <a
                href={pubuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Pubu 已上架，前往購買
              </a>
            </p>
            <p>
              <a
                href={appleBooksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Apple Books 已上架，前往購買
              </a>
            </p>
            <p>{book.purchaseNote}</p>
            <p className="mt-2 max-w-sm">{book.donationNote}</p>
          </div>
        </div>
      </footer>

      <Lightbox
        image={activeImage}
        images={galleryImages}
        onClose={() => setActiveImage(null)}
        onChange={setActiveImage}
      />
    </div>
  );
}
