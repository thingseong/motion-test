import styled from "styled-components";
import { useListContext } from "../../context/ListContext";



export default function VerticalList() {
  const {verticalItems, moveToHorizontal} = useListContext();
  const removeItem = (id: string) => {
    moveToHorizontal(id);
  };


  return (
    <Wrapper>
      {verticalItems.map((item) => (
        <ListItem key={item.id}>
          <Label>{item.label}</Label>
          <RemoveButton onClick={() => removeItem(item.id)}>
            ✕
          </RemoveButton>
        </ListItem>
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  max-width: 400px;

  

  border: 1px solid #e5e5e5;
  border-radius: 8px;
`;

const ListItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 40px 16px;

  border-bottom: 1px solid #eee;

  background-color: grey;

`;

const Label = styled.span`
  font-size: 14px;
`;

const RemoveButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;

  font-size: 16px;
  line-height: 1;

  color: #999;

  &:hover {
    color: #333;
  }
`;