import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const VERSION = "1.2.0";
const SIZE = "825MB";
/** 공개 저장소의 릴리즈 파일. 포트폴리오 규칙상 저장소 페이지가 아니라 파일 주소만 건다 */
const INSTALLER = `https://github.com/989-alt/graduation-video-release/releases/download/v${VERSION}/gradvid-setup-${VERSION}-x64.exe`;

const DESC = "사진 폴더만 넣으면 음악 박자에 맞춘 졸업영상을 만들어 주는 교사용 Windows 프로그램 졸업영상 만들기 사용 방법과 설치 파일 내려받기";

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
    body: "저작권 걱정 없는 음악 40곡이 들어 있어요. 곡의 힘찬 부분에서는 여러 장을 한 화면에 모으고, 박자마다 사진이 넘어가요. 내 음악 파일도 넣을 수 있어요.",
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
    body: "타임라인에서 사진 순서와 보여 주는 길이를 바꾸고, 자막을 고치고, 그림을 넣고, 화면 일부를 가려요. 되돌리기와 단축키도 있어요.",
  },
  {
    tag: "OFFLINE",
    title: "인터넷 없이 이 PC 안에서",
    body: "학생 사진과 얼굴 정보는 어디에도 올라가지 않아요. 사진을 살펴본 자료는 저장 폴더에만 있고 언제든 지울 수 있어요.",
  },
];

type Step = { title: string; shots: { src: string; alt: string; caption?: string }[]; items: ReactNode[] };

const STEPS: Step[] = [
  {
    title: "시작",
    shots: [{ src: "s1", alt: "1단계 시작 화면: 학교 이름, 학년·반, 졸업 회차, 저장할 곳, 새로 만들기 단추" }],
    items: [
      <><b>학교 이름</b>을 적고, 필요하면 학년·반과 졸업 회차도 넣어요(비워 둬도 돼요).</>,
      <><b>저장할 곳</b>: 기본으로 <code>문서\졸업영상</code> 안에 저장돼요. <Key>바꾸기</Key>로 다른 폴더를 고를 수 있어요.</>,
      <><Key>새로 만들기</Key>를 누르면 다음 단계로 넘어가요. 오른쪽 <b>만들던 영상 이어서 하기</b>에서 전에 만들던 영상을 다시 열 수 있어요.</>,
    ],
  },
  {
    title: "사진 넣기",
    shots: [{ src: "s2", alt: "2단계 사진 넣기 화면: 사진 100장을 다 살펴본 모습과 찾은 행사" }],
    items: [
      <>사진·동영상이 든 폴더를 골라요. <b>안쪽 폴더에 든 것까지 모두</b> 불러오고, 사진(JPG·PNG·HEIC)과 동영상(MP4·MOV)을 읽어요.</>,
      <>찍은 날짜 알아내기 → 흔들린 사진 가려내기 → 비슷한 사진·연속 사진 묶기 → 얼굴 찾기 → 같은 학생끼리 묶기 → 행사별로 나누기 순서로 살펴봐요.</>,
      <>살펴보는 동안 <b>템플릿과 음악을 먼저 골라도 돼요</b>. 창을 닫아도 다음에 열면 이어서 해요.</>,
      <>자동으로 빠지는 사진은 연속으로 찍은 거의 같은 사진과 흔들려서 쓸 수 없는 사진뿐이에요.</>,
    ],
  },
  {
    title: "템플릿",
    shots: [{ src: "s3", alt: "3단계 템플릿 고르기 화면: 손그림 다이어리, 영화처럼, 칠판 교실, 그때와 지금" }],
    items: [
      <>템플릿마다 <b>“달이 바뀔 때 · 자막이 나올 때 · 여러 장 한 화면에”</b> 세 가지 모습을 미리 보여 줘요. 예시 사진 자리에 우리 반 사진이 들어가요.</>,
      <>오른쪽 미리보기에서 고른 템플릿이 실제로 움직이는 모습을 봐요. <Key>다시 보기</Key>로 처음부터 다시 재생해요.</>,
      <><b>그때와 지금</b>은 학생마다 얼굴 위치에 맞춰 1학년 이름표 사진이 6학년 사진으로 바뀌어요. 이름표 사진 폴더를 따로 골라요.</>,
      <>나중에 템플릿을 바꿔도 직접 고친 내용은 그대로 남아요.</>,
    ],
  },
  {
    title: "음악",
    shots: [{ src: "s4", alt: "4단계 음악 고르기 화면: 곡 목록, 곡의 흐름 그래프, 담은 곡" }],
    items: [
      <>분위기(잔잔한·밝은·신나는·뭉클한)와 노래 있는 곡·연주곡으로 나눠 볼 수 있어요.</>,
      <>곡을 누르면 <b>가장 좋은 15초</b>를 들려줘요. 그래프에서 높은 곳이 힘찬 부분이에요.</>,
      <><Key>담기</Key>로 여러 곡을 담으면 아래 <b>담은 곡</b> 순서대로 이어서 써요. 한 곡이 끝나면 다음 곡이 시작되고, 곡 끝 5초는 소리가 점점 작아져요.</>,
      <><Key>내 음악 파일 넣기</Key>로 PC에 있는 음악도 쓸 수 있어요. 저작권은 직접 확인해 주세요.</>,
    ],
  },
  {
    title: "만들기 설정",
    shots: [
      { src: "s5", alt: "5단계 만들기 설정 위쪽: 첫 화면 제목, 제목 글씨, 자막, 사진 넘어가는 모습, 자막 나타나는 모습" },
      { src: "s5-more", alt: "5단계 만들기 설정 아래쪽: 영상 길이, 사진 움직임, 위아래 검은 띠, 다시 섞기", caption: "아래로 내리면 영상 길이와 사진 움직임을 정해요." },
    ],
    items: [
      <><b>첫 화면 제목</b>: 큰 제목과 작은 글씨를 쓰고 제목 글씨(글꼴)를 골라요. 입력한 내용은 바로 위 미리보기에 보여요.</>,
      <><b>자막</b>: 켜면 장면에 어울리는 문구를 자동으로 넣어요. 학생 이름이나 외모에 관한 문구는 넣지 않아요.</>,
      <><b>사진 넘어가는 모습 · 자막 나타나는 모습 · 사진 움직임</b>: 고른 것이 기본값이고, 편집에서 장면마다 따로 바꿀 수 있어요.</>,
      <><b>영상 길이</b>: 사진 전부 쓰기(길이 자동)와 길이 정하기(2분~10분) 가운데 골라요. 담은 곡이 길이에 다 들어가지 않으면 알려 줘요.</>,
      <>모두 기본값이 있어요. 그대로 두고 <Key>초안 만들기</Key>를 눌러도 돼요.</>,
    ],
  },
  {
    title: "학생·초상권",
    shots: [{ src: "s6", alt: "6단계 학생·초상권 확인 화면: 학생별 묶음과 쓰기·빼기·흐리게" }],
    items: [
      <>영상에 실제로 들어간 사진만 학생별로 묶어서 보여 줘요.</>,
      <>동의하지 않은 학생은 <Key>바꾸기</Key>에서 <b>빼기</b>(그 학생이 나온 사진을 영상에서 빼요)나 <b>흐리게</b>(얼굴만 흐리게 가려요)로 바꿔요. 기본은 <b>쓰기</b>예요.</>,
      <>같은 학생이 두 묶음으로 나뉘었으면 둘을 골라 <Key>고른 묶음 합치기</Key>를 눌러요.</>,
      <><b>확인해 볼 묶음</b>은 사진이 적어서 다른 묶음과 같은 학생인지 봐 달라는 표시예요.</>,
    ],
  },
  {
    title: "편집",
    shots: [
      { src: "s7", alt: "7단계 편집 화면: 미디어, 미리보기, 설정 칸, 타임라인" },
      { src: "s7-caption", alt: "자막 클립을 고른 모습: 오른쪽에서 문구와 글자 모양을 고쳐요", caption: "자막을 고르면 오른쪽에서 문구·글자 모양을 고치고, 화면에서 끌어 옮겨요." },
    ],
    items: [
      <><b>타임라인</b>: 사진·그림·가리기·자막·음악 줄이 있어요. 줄 위의 사진·자막 조각(클립)을 끌어 순서를 바꾸고, 가장자리를 끌어 보여 주는 길이를 바꿔요. <Key>박자에 붙이기</Key>를 켜 두면 박자에 맞춰 붙어요.</>,
      <><b>미리보기</b>: 화면 속 자막·그림·가리기를 눌러 고르고 끌어서 옮겨요. 자막은 두 번 누르면 바로 고쳐요.</>,
      <><b>위쪽 도구</b>: 고르기, 자르기 도구, 재생 위치에서 나누기, 자막 고치기, 사진 빼기, 가리기 추가(화면에서 끌어 가릴 곳을 그려요), 그림 넣기가 있어요.</>,
      <><b>사람 가리기</b>: 사진이나 동영상 위에서 가릴 사람의 얼굴을 누르면 그 얼굴만 가려요.</>,
      <><b>오른쪽 설정 칸</b>: 고른 클립을 보여 주는 길이, 사진 움직임, 넘어가는 모습, 음악 소리 크기·처음에 커지기·끝에 작아지기를 바꿔요.</>,
      <><b>미디어 칸</b>: 영상에 쓰지 않은 사진을 끌어서 타임라인에 넣어요. 행사별·달별로 찾을 수 있어요.</>,
      <>고친 것은 바로 저장돼요. <Key>Ctrl</Key>+<Key>Z</Key>로 되돌리고, 위쪽의 키보드 모양 단추를 누르면 단축키를 볼 수 있어요. <b>간단히 / 전문가 작업 공간</b>으로 화면을 바꿔요.</>,
    ],
  },
  {
    title: "내보내기",
    shots: [{ src: "s8", alt: "8단계 영상 파일로 내보내기 화면: 마지막 초상권 확인, 화질, 저장할 파일, 완성" }],
    items: [
      <><b>마지막 초상권 확인</b>: 빼기·흐리게로 정한 학생 목록과 아직 확인하지 않은 얼굴이 남아 있는지 다시 보여 줘요.</>,
      <><b>화질</b>: 고화질(1080p, 강당·TV 추천)과 빠르게(720p, 교실 화면용) 가운데 골라요.</>,
      <><b>저장할 파일</b>을 정하고 만들기를 눌러요. 빈 공간과 필요한 공간을 미리 알려 줘요.</>,
      <>만드는 동안 PC를 써도 돼요. 창을 닫아도 다음에 이어서 만들어요.</>,
      <>다 되면 <Key>바로 보기</Key>, <Key>폴더 열기</Key>, <Key>USB로 복사</Key> 가운데 원하는 것을 눌러요. MP4 파일이라 어느 PC·TV에서나 틀 수 있어요.</>,
    ],
  },
];

const INSTALL: ReactNode[] = [
  <>이 페이지의 <Key>설치 파일 받기</Key>를 눌러 <code>gradvid-setup-{VERSION}-x64.exe</code>를 내려받아요. 파일이 커서({SIZE}) 몇 분 걸려요.</>,
  <>브라우저가 “일반적으로 다운로드되지 않습니다”라며 막으면 다운로드 목록에서 그 파일의 <Key>…</Key> → <Key>유지</Key>를 눌러요.</>,
  <>받은 파일을 두 번 눌러 열어요. 파란 <b>“Windows의 PC 보호”</b> 창이 뜨면 <Key>추가 정보</Key> → <Key>실행</Key>을 눌러요. 개발자 인증(코드 서명)이 아직 없어서 뜨는 창이에요.</>,
  <>관리자 권한을 묻지 않고 내 계정에 설치돼요. 끝나면 바탕화면과 시작 메뉴에 <b>졸업영상 만들기</b>가 생겨요.</>,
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

      <section className="mt-14" aria-labelledby="howto">
        <h2 className="m-0 mb-1 font-[family-name:var(--font-label)] text-[13px] tracking-[0.12em] text-primary">HOW TO</h2>
        <p id="howto" className="m-0 mb-2 text-[22px] font-black text-on-surface">만드는 순서 (8단계)</p>
        <p className="m-0 mb-6 text-[15px] text-on-surface-variant break-keep">
          프로그램 위쪽의 단계 표시를 따라가요. 끝난 단계는 ✓, 덜 끝난 단계는 점선으로 보이고, 아무 단계나 눌러 오갈 수 있어요.
        </p>
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-[14px] border border-outline-variant bg-white p-5 sm:p-6">
              <h3 className="m-0 mb-4 flex items-center gap-3 text-[20px] font-black text-on-surface">
                <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-[8px] bg-night font-pixel text-lg text-mint">{i + 1}</span>
                <span className="sr-only">{i + 1}단계: </span>
                {s.title}
              </h3>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="flex flex-col gap-3 lg:col-span-7">
                  {s.shots.map((sh) => (
                    <Shot key={sh.src} {...sh} />
                  ))}
                </div>
                <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-[1.8] text-on-surface marker:text-outline lg:col-span-5">
                  {s.items.map((item, j) => (
                    <li key={j} className="break-keep">{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex justify-center">
          <div className="rounded-[14px] bg-night p-5">
            <Download />
          </div>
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
