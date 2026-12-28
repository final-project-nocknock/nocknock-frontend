import styled from "styled-components";

import detailIcon from "../../assets/images/icon/detail.svg";

// 광고 받을 품목 한 줄: 품목 + 예산과 조건 요약. <ul> 안에 넣는다
export default function RequestRow({ item, summary, onClick }) {
  return (
    <li>
      <Button type="button" aria-haspopup="dialog" onClick={onClick}>
        <Item>{item}</Item>
        <Summary>{summary}</Summary>
        <img src={detailIcon} alt="" />
      </Button>
    </li>
  );
}

// 줄 사이 간격 10px은 누르기 쉽게 버튼 안쪽 여백으로 넣는다
const Button = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 5px 0;
  text-align: left;

  & > img {
    flex-shrink: 0;
    margin-left: auto;
  }
`;

const Item = styled.span`
  flex-shrink: 0;
  max-width: 60%;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

// 길면 한 줄로 줄인다
const Summary = styled.span`
  min-width: 0;
  margin: 0 12px;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  line-height: 19px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
