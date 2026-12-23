import { useId } from "react";
import styled from "styled-components";

import Chip from "../../components/button/Chip";
import CustomConditionInput from "./CustomConditionInput";

// 출입 조건 한 묶음: 제목 + 조건 칩 목록 + 직접 입력
// conditions: [{ id, label, isSelected }]
// onToggle(id): 칩을 눌렀을 때, onAdd(label): 직접 입력을 마쳤을 때 (false를 돌려주면 입력한 글자를 남긴다)
export default function ConditionSection({
  title,
  conditions,
  onToggle,
  onAdd,
}) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <ChipList>
        {conditions.map(({ id, label, isSelected }) => (
          <li key={id}>
            <Chip isSelected={isSelected} onClick={() => onToggle(id)}>
              {label}
            </Chip>
          </li>
        ))}
      </ChipList>
      <CustomConditionInput label={`${title} 직접 입력`} onAdd={onAdd} />
    </section>
  );
}

const Title = styled.h2`
  ${({ theme }) => theme.typography.label}
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.ink};
`;

const ChipList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 13px;

  & > li {
    max-width: 100%;
  }
`;
