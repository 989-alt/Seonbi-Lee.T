import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const VERSION = "1.3.0";
const SIZE = "826MB";
/** 공개 저장소의 릴리즈 파일(설치 파일과 사용 설명서 HTML을 한 폴더로 묶은 zip). 포트폴리오 규칙상 저장소 페이지가 아니라 파일 주소만 건다 */
const INSTALLER = `https://github.com/989-alt/graduation-video-release/releases/download/v${VERSION}/gradvid-${VERSION}-windows.zip`;

const DESC = "사진 폴더만 넣으면 음악 박자에 맞춘 졸업영상을 만들어 주는 교사용 Windows 프로그램 졸업영상 만들기 소개와 설치 파일 내려받기";

export const metadata: Metadata = {
  title: "졸업영상 만들기 // 방구석게이머",
  description: DESC,
  alternates: { canonical: "/graduation-video" },
  openGraph: { title: "졸업영상 만들기 // 방구석게이머", description: DESC, url: "/graduation-video" },
};

/** 화면에 나오는 단추 글자 */
function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="mx-[2px] inline-block whitespace-nowrap rounded-[6px] border border-b-[3px] border-outline bg-white px-[7px] py-[1px] font-sans text-[0.92em] font-bold text-on-surface">
      {children}
    </kbd>
  );
}

function Download() {
  return (
    <div className="flex flex-col gap-2">
      <a href={INSTALLER} className="rounded-[8px] bg-mint px-5 py-3 text-center font-pixel text-base font-bold text-night">
        ▼ 설치 파일 받기
      </a>
      <span className="text-center text-[13px] text-lilac">
        v{VERSION} · {SIZE} · Windows 10/11 64비트
      </span>
    </div>
  );
}

function Shot({ src, alt, caption, eager }: { src: string; alt: string; caption?: string; eager?: boolean }) {
  return (
    <figure className="m-0 overflow-hidden rounded-[12px] border border-outline-variant bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/graduation-video/${src}.webp`} alt={alt} width={1440} height={900} loading={eager ? "eager" : "lazy"} className="block h-auto w-full" />
      {caption && <figcaption className="px-4 py-2 text-[13px] text-on-surface-variant">{caption}</figcaption>}
    </figure>
  );
}

const FEATURES: { tag: string; title: string; body: ReactNode }[] = [
  {
    tag: "AUTO",
    title: "사진 폴더만 넣으면 끝",
    body: "학년 공유 폴더를 통째로 넣어도 돼요. 찍은 날짜를 알아내고, 흔들린 사진과 연속으로 찍은 거의 같은 사진을 빼고, 얼굴을 찾고, 행사별로 알아서 나눠요.",
  },
  {
    tag: "BEAT",
    title: "음악 박자에 맞춘 화면 전환",
    body: "AI로 만든 음악 40곡이 들어 있어요. 비상업적인 용도로만 써 주세요. 곡의 힘찬 부분에서는 여러 장을 한 화면에 모으고, 박자마다 사진이 넘어가요. 내 음악 파일도 넣을 수 있어요.",
  },
  {
    tag: "TEMPLATE",
    title: "템플릿 4가지",
    body: "손그림 다이어리, 영화처럼, 칠판 교실, 그때와 지금(1학년 이름표 사진이 6학년 사진으로 바뀌는 연출) 가운데 골라요.",
  },
  {
    tag: "PRIVACY",
    title: "초상권 확인",
    body: "같은 학생끼리 사진을 묶어 보여 줘요. 동의하지 않은 학생은 “빼기”로 영상에서 빼거나 “흐리게”로 얼굴만 가려요.",
  },
  {
    tag: "EDIT",
    title: "편집기",
    body: "타임라인에서 사진과 순서, 보여 주는 길이, 노래 길이를 바꾸고, 자막을 고치고, 그림을 넣고, 화면 일부를 가려요. 되돌리기와 단축키도 있어요.",
  },
  {
    tag: "OFFLINE",
    title: "인터넷 없이 이 PC 안에서",
    body: "학생 사진과 얼굴 정보는 어디에도 올라가지 않아요. 사진을 살펴본 자료는 저장 폴더에만 있고 언제든 지울 수 있어요.",
  },
];

const INSTALL: ReactNode[] = [
  <><Key>설치 파일 받기</Key>를 눌러 <code>gradvid-{VERSION}-windows.zip</code>을 내려받아요. 파일이 커서({SIZE}) 몇 분 걸려요.</>,
  <>받은 압축 파일을 오른쪽 클릭해 <Key>압축 풀기</Key>를 눌러요. <b>졸업영상 만들기 {VERSION}</b> 폴더 안에 설치 파일과 <b>사용 설명서</b>가 들어 있어요.</>,
  <>설치 파일을 두 번 눌러 열어요. 파란 <b>“Windows의 PC 보호”</b> 창이 뜨면 <Key>추가 정보</Key> → <Key>실행</Key>을 눌러요. 개발자 인증(코드 서명)이 아직 없어서 뜨는 창이에요.</>,
  <>만드는 방법은 같은 폴더의 <b>사용 설명서.html</b>을 열어 보세요. 실제 화면과 함께 8단계로 설명해요.</>,
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "학교 인터넷에서 설치 파일을 받을 수 없어요",
    a: <>학교 인터넷이 외부 파일 서버(GitHub)를 막는 경우가 있어요. 집에서 받아 USB로 옮겨 설치해 주세요. 설치한 뒤에는 인터넷이 없어도 돼요.</>,
  },
  {
    q: "영상이 안 나오거나 미리보기가 검게 나와요",
    a: <>Windows 이름 끝에 <b>N</b> 또는 <b>KN</b>이 붙은 PC(예: Windows 11 Pro KN)는 동영상 재생 기능이 빠져 있어요. Windows 설정 → 앱 → 선택적 기능에서 <b>미디어 기능 팩</b>을 추가해 주세요.</>,
  },
  {
    q: "영상 길이를 줄이고 싶어요",
    a: <>5단계 <b>만들기 설정</b> → 영상 길이에서 <b>길이 정하기</b>로 바꾸고 <Key>바꾼 설정으로 다시 만들기</Key>를 눌러요. 직접 고친 내용은 그대로 남아요.</>,
  },
  {
    q: "한 학생이 나오지 않게 하고 싶어요",
    a: <>6단계 <b>학생·초상권</b>에서 그 학생을 <b>빼기</b>로 바꿔요. 얼굴만 가리려면 <b>흐리게</b>로 바꾸거나, 7단계 <b>편집</b>에서 <b>가리기 추가</b>를 써요.</>,
  },
  {
    q: "만들다 멈췄어요",
    a: <>프로그램을 다시 열고 8단계 <b>내보내기</b>에서 이어서 만들어요.</>,
  },
  {
    q: "지우고 싶어요",
    a: <>Windows 설정 → 앱 → 설치된 앱에서 <b>졸업영상 만들기</b>를 제거해요. 만든 영상과 저장 폴더는 지우지 않고 남겨 둬요.</>,
  },
];

export default function GraduationVideoPage() {
  return (
    <main className="flex-grow pt-24 px-6 md:px-12 lg:px-20 pb-20 max-w-[1280px] mx-auto w-full">
      <div className="mt-6 mb-10">
        <PageHero
          label="GRADUATION VIDEO · 졸업영상 만들기"
          title={<>졸업영상 <span className="text-mint">만들기</span></>}
          desc="사진 폴더만 넣으면 음악 박자에 맞춘 졸업영상을 만들어 주는 선생님용 Windows 프로그램이에요. 인터넷 없이 이 PC 안에서만 만들어요."
          action={<Download />}
        />
      </div>

      <Reveal>
        <Shot src="s7" alt="졸업영상 만들기 편집 화면: 미디어, 미리보기, 타임라인" caption="편집 화면이에요. 화면 속 학생 사진은 AI로 만든 예시 사진이에요." eager />
      </Reveal>

      <section className="mt-14">
        <h2 className="m-0 mb-1 font-[family-name:var(--font-label)] text-[13px] tracking-[0.12em] text-primary">FEATURES</h2>
        <p className="m-0 mb-6 text-[22px] font-black text-on-surface">무엇을 해 주나요</p>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="rounded-[14px] border border-outline-variant bg-white p-6">
              <span className="font-pixel text-[12px] tracking-[0.12em] text-tertiary">{f.tag}</span>
              <h3 className="m-0 mt-1 mb-2 text-[18px] font-black text-on-surface">{f.title}</h3>
              <p className="m-0 text-[15px] leading-[1.7] text-on-surface-variant">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[14px] border border-outline-variant bg-white p-7 md:p-8 lg:col-span-7">
          <h2 className="m-0 mb-1 font-[family-name:var(--font-label)] text-[13px] tracking-[0.12em] text-primary">INSTALL</h2>
          <p className="m-0 mb-6 text-[22px] font-black text-on-surface">설치하기</p>
          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {INSTALL.map((item, i) => (
              <li key={i} className="flex gap-3 rounded-[10px] bg-surface-container px-4 py-3 text-[15px] leading-[1.7] text-on-surface">
                <span aria-hidden className="font-pixel text-primary">{i + 1}</span>
                <span className="min-w-0 break-keep">{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[14px] border border-outline-variant bg-white p-7 md:p-8 lg:col-span-5">
          <h2 className="m-0 mb-1 font-[family-name:var(--font-label)] text-[13px] tracking-[0.12em] text-primary">SYSTEM</h2>
          <p className="m-0 mb-6 text-[22px] font-black text-on-surface">필요한 것</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-[1.7] text-on-surface">
            <li>· Windows 10 또는 11 (64비트) PC</li>
            <li>· Mac·크롬북에서는 쓸 수 없어요</li>
            <li>· 관리자 권한은 없어도 돼요</li>
            <li>· 설치에 약 2GB, 영상 한 편에 약 0.5GB의 빈 공간이 필요해요</li>
            <li>· 설치한 뒤에는 인터넷이 필요 없어요</li>
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="m-0 mb-1 font-[family-name:var(--font-label)] text-[13px] tracking-[0.12em] text-primary">FAQ</h2>
        <p className="m-0 mb-6 text-[22px] font-black text-on-surface">문제 해결</p>
        <div className="flex flex-col gap-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-[14px] border border-outline-variant bg-white px-5 py-4">
              <summary className="cursor-pointer list-none text-[16px] font-bold text-on-surface [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="mr-2 inline-block font-pixel text-primary transition-transform group-open:rotate-90">▸</span>
                {f.q}
              </summary>
              <p className="m-0 mt-3 text-[15px] leading-[1.8] text-on-surface-variant break-keep">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
