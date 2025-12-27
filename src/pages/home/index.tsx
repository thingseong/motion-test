import styled from "styled-components";
import HorizontalCardList from "../../component/list/HorizontalCardList";
import VerticalList from "../../component/list/VerticalList";
import { useListContext } from "../../context/ListContext";
import { useEffect, useRef } from "react";
import { animate, useMotionValue, useTransform } from "framer-motion";

const Home = () => {
    const {horizontalItems, expandListMotion, setExpandListMotion} = useListContext();

    const listRef = useRef<HTMLDivElement>(null);
    const baseScrollTop = useRef(0);

    const scrollY = useMotionValue(0);
    

    useEffect(() => {
        if(expandListMotion === false || horizontalItems.length !== 1) return;
        
        const handlePlayAnime = () => {
            if(!listRef.current) return;
            const el = listRef.current;
            baseScrollTop.current = el.scrollTop;
        }

        const handleCompleteAnime = () => {
            setExpandListMotion(false);
        }

        const handleUpdateAnime = (latest: number) => {
            if(!listRef.current) return;
            const el = listRef.current;
            el.scrollTop = baseScrollTop.current + latest;
        }
        animate(scrollY, 82, {duration:0.3, onComplete: handleCompleteAnime, onUpdate: handleUpdateAnime, onPlay: handlePlayAnime})
    }, 
    [
        expandListMotion    
    ]);

    useEffect(() => {
        if(expandListMotion) return;
        scrollY.set(0);
    }, [expandListMotion])

    return <MainLayout ref={listRef} anchor={expandListMotion}>
            <h1>123123123</h1>
            <HorizontalCardList motionValue={scrollY}></HorizontalCardList>
            <VerticalList ></VerticalList>
        </MainLayout>
}


const MainLayout = styled.main<{anchor:boolean}>`
    display:flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;

    height: 80vh;
    overflow-y: auto;
    
`

export default Home;