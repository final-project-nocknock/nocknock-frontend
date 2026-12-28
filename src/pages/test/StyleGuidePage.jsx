import { useState } from "react";
import styled, { useTheme } from "styled-components";

import paddingCharcoal from "../../assets/images/product/padding-charcoal.webp";
import paddingWhite from "../../assets/images/product/padding-white.webp";
import BottomActionBar from "../../components/bar/BottomActionBar";
import Chip from "../../components/button/Chip";
import CommonButton from "../../components/button/CommonButton";
import ApplicationCard from "../../components/card/ApplicationCard";
import AuthForm from "../../components/form/AuthForm";
import Header from "../../components/header/Header";
import CommonInput from "../../components/input/CommonInput";
import ChecklistRow from "../../components/list/ChecklistRow";
import Wordmark from "../../components/logo/Wordmark";
import BottomSheet from "../../components/modal/BottomSheet";
import ModalBase from "../../components/modal/ModalBase";
import Toast from "../../components/toast/Toast";
import useToast from "../../hooks/useToast";
import formatNumber from "../../utils/formatNumber";

// 에셋 확인용: assets/images 아래 이미지를 자동으로 모은다
const assetImages = import.meta.glob(
  "../../assets/images/**/*.{svg,png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  },
);

// 글자 스타일별 예시 문구
const TYPOGRAPHY_SAMPLES = {
  display: "똑똑!",
  title: "찾으시는 물건을 말씀해 주시겠습니까?",
  modalTitle: "가입을 마쳤습니다.",
  cardTitle: "오브넬",
  sectionTitle: "지원서를 돌려보낸 이유",
  label: "이메일",
  button: "의뢰서 보내기",
  headerTitle: "의뢰 접수",
  input: "nocknock@example.com",
  body14: "그에 맞는 광고만 살피겠습니다.",
  body13: "광고를 살피는 방식부터 안내해 드리겠습니다.",
  caption: "+ 직접 입력 (20자 이내)",
};

const FONT_SAMPLES = [
  { id: "sans", name: "Noto Sans KR", text: "똑똑 집사", weights: [400, 500, 700] },
  { id: "serif", name: "Noto Serif KR", text: "똑똑 집사", weights: [400, 600, 900] },
  { id: "display", name: "Instrument Serif", text: "Nock Nock. 150,000", weights: [400] },
  {
    id: "display",
    name: "Instrument Serif (italic)",
    text: "Nock Nock. 150,000",
    weights: [400],
    isItalic: true,
  },
  { id: "mono", name: "IBM Plex Mono", text: "0 / 100", weights: [400] },
];

const CHIP_SAMPLES = [
  "거위털 충전재",
  "물세탁 가능",
  "후드 있음",
  "엉덩이를 덮는 기장",
  "600g 이하",
  "발수",
];

export default function StyleGuidePage() {
  const theme = useTheme();
  const { showToast } = useToast();
  const assets = Object.entries(assetImages);
  const [openModal, setOpenModal] = useState(null);
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("210000");
  const [selectedChips, setSelectedChips] = useState(["거위털 충전재"]);

  const closeModal = () => setOpenModal(null);

  const toggleChip = (text) =>
    setSelectedChips((prev) =>
      prev.includes(text) ? prev.filter((v) => v !== text) : [...prev, text],
    );

  return (
    <Page>
      <Section>
        <SectionName>색상</SectionName>
        <ColorGrid>
          {Object.entries(theme.colors).map(([name, value]) => (
            <li key={name}>
              <Swatch $color={value} />
              <Name>{name}</Name>
              <Value>{value}</Value>
            </li>
          ))}
        </ColorGrid>
      </Section>

      <Section>
        <SectionName>글자 스타일</SectionName>
        {Object.keys(theme.typography).map((name) => (
          <Row key={name}>
            <Value>{name}</Value>
            <TypographySample $name={name}>
              {TYPOGRAPHY_SAMPLES[name] ?? "똑똑 집사"}
            </TypographySample>
          </Row>
        ))}
      </Section>

      <Section>
        <SectionName>글꼴</SectionName>
        {FONT_SAMPLES.map(({ id, name, text, weights, isItalic }) => (
          <Row key={name}>
            <Value>{name}</Value>
            {weights.map((weight) => (
              <FontSample
                key={weight}
                $font={id}
                $weight={weight}
                $isItalic={isItalic}
              >
                {text} ({weight})
              </FontSample>
            ))}
          </Row>
        ))}
      </Section>

      <Section>
        <SectionName>이미지 에셋</SectionName>
        {assets.length === 0 ? (
          <Value>등록된 이미지 없음</Value>
        ) : (
          <AssetGrid>
            {assets.map(([path, src]) => (
              <li key={path}>
                <AssetImage src={src} alt="" />
                <Value>{path.replace("../../assets/images/", "")}</Value>
              </li>
            ))}
          </AssetGrid>
        )}
      </Section>

      <Section>
        <SectionName>워드마크 (Wordmark)</SectionName>
        <Row>
          <Value>small</Value>
          <Wordmark />
        </Row>
        <Row>
          <Value>large</Value>
          <Wordmark size="large" />
        </Row>
      </Section>

      <Section>
        <SectionName>헤더 (Header)</SectionName>
        <Row>
          <Value>back</Value>
          <FullWidth>
            <Header variant="back" title="로그인" />
          </FullWidth>
        </Row>
        <Row>
          <Value>back, hideDivider</Value>
          <FullWidth>
            <Header variant="back" title="상품 상세" hideDivider />
          </FullWidth>
        </Row>
        <Row>
          <Value>title</Value>
          <FullWidth>
            <Header variant="title" title="지원서 심사" />
          </FullWidth>
        </Row>
        <Row>
          <Value>logo</Value>
          <FullWidth>
            <Header variant="logo" />
          </FullWidth>
        </Row>
        <Row>
          <Value>logo, onLogout</Value>
          <FullWidth>
            <Header variant="logo" onLogout={() => alert("로그아웃")} />
          </FullWidth>
        </Row>
      </Section>

      <Section>
        <SectionName>버튼 (CommonButton)</SectionName>
        <Row>
          <Value>primary</Value>
          <CommonButton>의뢰서 보내기</CommonButton>
        </Row>
        <Row>
          <Value>secondary</Value>
          <CommonButton variant="secondary">수정하기</CommonButton>
        </Row>
        <Row>
          <Value>disabled</Value>
          <CommonButton disabled>로그인하기</CommonButton>
        </Row>
      </Section>

      <Section>
        <SectionName>하단 고정 버튼 (BottomActionBar)</SectionName>
        <Row>
          <Value>버튼 1개</Value>
          <FullWidth>
            <BottomActionBar>
              <CommonButton>집사에게 의뢰하기</CommonButton>
            </BottomActionBar>
          </FullWidth>
        </Row>
        <Row>
          <Value>버튼 2개 가로 (row)</Value>
          <FullWidth>
            <BottomActionBar>
              <CommonButton variant="secondary">수정하기</CommonButton>
              <CommonButton>의뢰하기</CommonButton>
            </BottomActionBar>
          </FullWidth>
        </Row>
        <Row>
          <Value>버튼 2개 세로 (column)</Value>
          <FullWidth>
            <BottomActionBar direction="column">
              <CommonButton>가입하기</CommonButton>
              <CommonButton variant="secondary">로그인하기</CommonButton>
            </BottomActionBar>
          </FullWidth>
        </Row>
      </Section>

      <Section>
        <SectionName>모달 (ModalBase)</SectionName>
        <Row>
          <Value>버튼 1개, onClose 없음 (버튼으로만 닫힘)</Value>
          <CommonButton
            variant="secondary"
            onClick={() => setOpenModal("single")}
          >
            가입 완료 모달 열기
          </CommonButton>
        </Row>
        <Row>
          <Value>버튼 2개, onClose (Esc, 배경 눌러서 닫힘)</Value>
          <CommonButton
            variant="secondary"
            onClick={() => setOpenModal("double")}
          >
            의뢰 마치기 모달 열기
          </CommonButton>
        </Row>

        {openModal === "single" && (
          <ModalBase
            title="가입을 마쳤습니다."
            description="광고를 살피는 방식부터 안내해 드리겠습니다."
          >
            <CommonButton onClick={closeModal}>시작하기</CommonButton>
          </ModalBase>
        )}
        {openModal === "double" && (
          <ModalBase
            title={"숏패딩 의뢰를\n마칠까요?"}
            description="앞으로 이 품목의 광고는 받지 않겠습니다."
            onClose={closeModal}
          >
            <CommonButton variant="secondary" onClick={closeModal}>
              계속하기
            </CommonButton>
            <CommonButton onClick={closeModal}>마치기</CommonButton>
          </ModalBase>
        )}
      </Section>

      <Section>
        <SectionName>지원서 카드 (ApplicationCard)</SectionName>
        <Row>
          <Value>기본</Value>
          <ApplicationCard
            to="/applications/1"
            brand="오브넬"
            name="하프문 후드 다운"
            price={198000}
            image={paddingCharcoal}
          />
        </Row>
        <Row>
          <Value>긴 이름</Value>
          <ApplicationCard
            to="/applications/2"
            brand="노스폴드 아웃도어 컴퍼니 코리아"
            name="리브 스탠드 다운 라이트웨이트 리사이클 나일론 에디션"
            price={1168000}
            image={paddingWhite}
          />
        </Row>
        <Row>
          <Value>사진 없음</Value>
          <ApplicationCard
            to="/applications/3"
            brand="노스폴드"
            name="리브 스탠드 다운"
            price={168000}
          />
        </Row>
      </Section>

      <Section>
        <SectionName>점검 항목 (ChecklistRow)</SectionName>
        <ul>
          <ChecklistRow label="거위털 충전재" value="거위 솜털 80%" />
          <ChecklistRow label="집에서 물세탁할 수 없는 상품" value="3건" />
          <ChecklistRow label="발수" isUnverified />
          <ChecklistRow
            label="엉덩이를 덮는 기장이면서 허리 조절이 가능한 상품"
            value="총장 82cm, 허리 안쪽 스트링으로 조절 가능"
          />
          <ChecklistRow label="hideDivider" value="구분선 없음" hideDivider />
        </ul>
      </Section>

      <Section>
        <SectionName>입력창 (CommonInput)</SectionName>
        <Row>
          <Value>기본</Value>
          <CommonInput
            label="이메일"
            type="email"
            placeholder="nocknock@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Row>
        <Row>
          <Value>amount, unit</Value>
          <CommonInput
            label="예산 상한"
            variant="amount"
            unit="원"
            value={formatNumber(budget)}
            onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))}
          />
        </Row>
        <Row>
          <Value>error</Value>
          <CommonInput
            label="비밀번호"
            type="password"
            defaultValue="12345678"
            error="에러 문구 예시"
          />
        </Row>
      </Section>

      <Section>
        <SectionName>칩 (Chip)</SectionName>
        <Row>
          <Value>small (누르면 선택)</Value>
          <ChipList>
            {CHIP_SAMPLES.map((text) => (
              <Chip
                key={text}
                isSelected={selectedChips.includes(text)}
                onClick={() => toggleChip(text)}
              >
                {text}
              </Chip>
            ))}
          </ChipList>
        </Row>
        <Row>
          <Value>medium</Value>
          <ChipList>
            <Chip size="medium" isSelected>
              숏패딩
            </Chip>
            <Chip size="medium">통학 백팩</Chip>
          </ChipList>
        </Row>
      </Section>

      <Section>
        <SectionName>로그인·가입 폼 (AuthForm)</SectionName>
        <Row>
          <Value>
            두 칸을 채우면 버튼 활성화. 이메일 형식이 틀리면 안내, 맞으면 알림
          </Value>
          <FullWidth>
            <AuthForm
              title={"어느 분이신지\n확인하겠습니다."}
              submitLabel="로그인하기"
              onSubmit={({ email }) => alert(`${email} 확인`)}
            />
          </FullWidth>
        </Row>
      </Section>

      <Section>
        <SectionName>바텀시트 (BottomSheet)</SectionName>
        <CommonButton variant="secondary" onClick={() => setOpenModal("sheet")}>
          품목 메뉴 열기
        </CommonButton>

        {openModal === "sheet" && (
          <BottomSheet
            title="숏패딩 의뢰를 어떻게 할까요?"
            description="조건을 고치시면 새 기준으로 다시 심사하겠습니다."
            onClose={closeModal}
            actions={
              <>
                <CommonButton variant="secondary" onClick={closeModal}>
                  의뢰 마치기
                </CommonButton>
                <CommonButton onClick={closeModal}>조건 수정하기</CommonButton>
              </>
            }
          />
        )}
      </Section>

      <Section>
        <SectionName>안내 (Toast)</SectionName>
        <CommonButton
          variant="secondary"
          onClick={() =>
            showToast(
              "하프문 후드 다운을 돌려보냈습니다.\n같은 상품은 다시 올리지 않겠습니다.",
            )
          }
        >
          안내 띄우기
        </CommonButton>
      </Section>

      <Toast />
    </Page>
  );
}

const Page = styled.main`
  max-width: 430px;
  margin: 0 auto;
  padding: 24px;
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionName = styled.h2`
  ${({ theme }) => theme.typography.sectionTitle}
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.ink};
`;

const ColorGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

const Swatch = styled.div`
  height: 56px;
  margin-bottom: 4px;
  border: 1px solid ${({ theme }) => theme.colors.rule};
  border-radius: 4px;
  background: ${({ $color }) => $color};
`;

const Name = styled.p`
  ${({ theme }) => theme.typography.label}
`;

const Value = styled.p`
  ${({ theme }) => theme.typography.caption}
  color: ${({ theme }) => theme.colors.muted};
  word-break: break-all;
`;

const Row = styled.div`
  margin-bottom: 16px;
`;

const TypographySample = styled.p`
  ${({ theme, $name }) => theme.typography[$name]}
`;

const FontSample = styled.p`
  font-family: ${({ theme, $font }) => theme.fonts[$font]};
  font-size: 20px;
  font-style: ${({ $isItalic }) => ($isItalic ? "italic" : "normal")};
  font-weight: ${({ $weight }) => $weight};
`;

const AssetGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

const AssetImage = styled.img`
  width: 100%;
  height: 80px;
  object-fit: contain;
  background: ${({ theme }) => theme.colors.fog};
`;

// 화면 전체 너비로 쓰는 컴포넌트를 실제 너비로 보여준다
const FullWidth = styled.div`
  margin: 4px -24px 0;
`;

const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;
