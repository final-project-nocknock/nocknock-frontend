import styled from "styled-components";

// 여러 지원서 중 몇 번째인지 보여주는 점. 누르면 그 지원서로 간다
export default function PageDots({ count, currentIndex, onSelect }) {
  return (
    <List>
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <Dot
            type="button"
            aria-label={`${index + 1}번째 지원서`}
            aria-current={index === currentIndex || undefined}
            $isCurrent={index === currentIndex}
            onClick={() => onSelect(index)}
          />
        </li>
      ))}
    </List>
  );
}

const List = styled.ul`
  display: flex;
  justify-content: center;
  margin-top: 17px;
`;

// 점은 7px이고, 누르기 쉽게 주변 여백까지 버튼으로 둔다
const Dot = styled.button`
  display: block;
  padding: 10px 3px;

  &::before {
    content: "";
    display: block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $isCurrent, theme }) =>
      $isCurrent ? theme.colors.ink : theme.colors.rule};
  }
`;
