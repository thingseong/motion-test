import { animate, AnimatePresence, motion, MotionValue, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useListContext } from "../../context/ListContext";


type Props = {
  motionValue: MotionValue<number>;
}

export default function HorizontalCardList({motionValue}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const baseScrollLeft = useRef(0);


  const scrollX = useMotionValue(0);
  const cardWidth = useTransform(scrollX, [0, 132], [0, 120]);
  const leftMargin = useTransform(scrollX, [0, 132], [0, 12]);

  const containerHeight = useTransform(motionValue, [0, 82], [0, 82]);


  const {horizontalItems, addHorizontalItemMotion, setAddHorizontalItemMotion, expandListMotion} = useListContext();

  const scrollEnd = () => {
    if(!containerRef.current) return;
    const el = containerRef.current;
    el.scrollLeft = el.scrollWidth;
  }

  const setBaseScrollLeft = () => {
    if(!containerRef.current) return;
    const el = containerRef.current;
    baseScrollLeft.current = el.scrollLeft;
  }

  const addItem = () => {
    // const nextId = crypto.randomUUID()
    // setBaseScrollLeft();
    // scrollEnd();
    // setAddItemMotion(true);
  };

  const resetScorollX = () => {
    scrollX.set(0);
  }

  useLayoutEffect(() => {
    if(addHorizontalItemMotion === false || horizontalItems.length < 2) return;
    setBaseScrollLeft();
    scrollEnd();

    const handleCompleteAnime = () => {
      setAddHorizontalItemMotion(false);
    }

    const handleUpdateAnime = (latest: number) => {
      if(!containerRef.current) return;
      const el = containerRef.current;
      el.scrollLeft = baseScrollLeft.current + latest;
      
    }

    animate(scrollX, 132, {
      duration: 0.5,
      onComplete: handleCompleteAnime,
      onUpdate: handleUpdateAnime
    })
  }, [addHorizontalItemMotion, horizontalItems]);


  useEffect(() => {
    if(addHorizontalItemMotion) return;
    resetScorollX();

  }, [addHorizontalItemMotion])



  return (
    <AnimatePresence>
      {horizontalItems.length > 0 &&
      <RootContainer style={{height: expandListMotion ? containerHeight : 82} }>
        <Container ref={containerRef} anchor={addHorizontalItemMotion} initial={{x: 40, opacity: 0}} animate={{x:0, opacity:1}} transition={{duration:0.3, ease:'easeInOut'}}>
          {horizontalItems.map((item, index) => (
            <Card key={item.id} style={{width: index === 0 ? 120 : horizontalItems.length - 1 === index 
                && addHorizontalItemMotion ? cardWidth : 120, 
              marginLeft: index === 0 ? 12: horizontalItems.length - 1 === index 
                && addHorizontalItemMotion ? leftMargin : 12}}>
                  {item.label}
              </Card>
          ))}

          <AddButton onClick={addItem}>+ 추가하기</AddButton>
        </Container>
      </RootContainer>
      }
    </AnimatePresence>
  );
}
const RootContainer = styled(motion.div)`
  width: 100%;
`

const Container = styled(motion.div)<{anchor:boolean}>`
  display: flex;
  align-items: center;

  padding-right: ${({anchor}) => `${anchor ? '120px' : "0px"}`};
  border: 1px solid #e5e5e5;
  border-radius: 8px;

  overflow-x: auto;
`;

const Card = styled(motion.div)`
  /* min-width: 120px; */
  height: 80px;

  border-radius: 8px;
  background: #f5f5f5;

  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: 500;
  flex-shrink: 0;
  
`;

const AddButton = styled.button`
  min-width: 120px;
  height: 80px;
  margin-left: 12px;

  border-radius: 8px;
  border: 1px dashed #ccc;
  background: white;

  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background: #fafafa;
  }
`;