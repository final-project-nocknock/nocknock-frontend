import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import requestTrayImage from "../../assets/images/photo/request-tray.webp";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import Toast from "../../components/toast/Toast";
import useRequestDraft from "../../hooks/useRequestDraft";
import useToast from "../../hooks/useToast";
import RequestTextField from "./RequestTextField";

const UNSUPPORTED_MESSAGE =
  "아직 맡을 수 없는 물건입니다.\n다른 물건으로 말씀해 주시겠습니까?";
const EXISTING_MESSAGE =
  "이미 맡기신 의뢰입니다.\n조건을 고쳐 다시 맡기실 수 있습니다.";

// 의뢰 접수: 찾는 물건을 한 문장으로 적는다
export default function RequestNewPage() {
  const navigate = useNavigate();
  const titleId = useId();
  const { showToast } = useToast();
  const { text, setText, submitText } = useRequestDraft();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFilled = text.trim() !== "";

  // 품목을 판별하는 동안(최대 10초) 입력창을 잠그고 버튼을 꺼 둔다
  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const { result, needId } = await submitText();

      if (result === "unsupported") {
        setIsSubmitting(false);
        showToast(UNSUPPORTED_MESSAGE);
        return;
      }
      // 같은 품목의 열린 의뢰가 있으면 새로 만들지 않고 그 의뢰의 조건을 고치게 한다
      if (result === "existing") {
        showToast(EXISTING_MESSAGE);
        navigate(`/request/${needId}/conditions`);
        return;
      }
      navigate("/request/confirm");
    } catch (error) {
      setIsSubmitting(false);
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (error.code === "COMMON401") return;
      showToast(error.message);
    }
  };

  return (
    <>
      <Header variant="back" title="의뢰 접수" />

      <Main>
        <Title id={titleId}>{"찾으시는 물건을\n말씀해 주시겠습니까?"}</Title>

        <Content>
          <FieldArea>
            <RequestTextField
              aria-labelledby={titleId}
              placeholder="예) 등교할 때 입을 숏패딩을 찾아요."
              value={text}
              readOnly={isSubmitting}
              onChange={(e) => setText(e.target.value)}
            />
          </FieldArea>
          <Guide>
            {"찾으시는 물건을 적어 주시면\n그에 맞는 광고만 살피겠습니다."}
          </Guide>
          <Photo src={requestTrayImage} alt="" />
        </Content>
      </Main>

      {/* 판별 결과, 출입 조건을 저장하다 품목이 없어져 돌아왔을 때 안내 */}
      <Toast hasActionBar />

      <BottomActionBar>
        <CommonButton
          disabled={!isFilled || isSubmitting}
          onClick={handleSubmit}
        >
          의뢰서 보내기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  display: flex;
  flex-direction: column;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  padding: 30px ${({ theme }) => theme.layout.sidePadding} 32px;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

// 회색 영역. 화면이 길면 남는 높이를 채우고 사진은 아래에 붙는다
const Content = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  padding-top: 24px;
  background: ${({ theme }) => theme.colors.fog};
`;

const FieldArea = styled.div`
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
`;

const Guide = styled.p`
  ${({ theme }) => theme.typography.body14}
  margin: 45px ${({ theme }) => theme.layout.sidePadding} 30px;
  color: ${({ theme }) => theme.colors.body};
  white-space: pre-line;
`;

const Photo = styled.img`
  width: 100%;
  height: 209px;
  margin-top: auto;
  object-fit: cover;
`;
