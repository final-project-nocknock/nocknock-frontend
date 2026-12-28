import CommonButton from "../../components/button/CommonButton";
import BottomSheet from "../../components/modal/BottomSheet";

// 품목 메뉴 바텀시트: 품목 줄을 누르면 의뢰를 마칠지 조건을 고칠지 고른다
export default function RequestMenuSheet({
  item,
  onClose,
  onFinish,
  onEditConditions,
}) {
  return (
    <BottomSheet
      title={`${item} 의뢰를 어떻게 할까요?`}
      description="조건을 고치시면 새 기준으로 다시 심사하겠습니다."
      onClose={onClose}
      actions={
        <>
          <CommonButton variant="secondary" onClick={onFinish}>
            의뢰 마치기
          </CommonButton>
          <CommonButton onClick={onEditConditions}>조건 수정하기</CommonButton>
        </>
      }
    />
  );
}
