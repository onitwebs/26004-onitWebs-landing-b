import {Link} from "react-router-dom";
import "./Portfolio.css";

function Portfolio() {
    return (
        <section id="portfolio">
            <h2>포트폴리오</h2>

            <div>
                <article>
                    <h3>1.랜딩페이지(기본형) 제작</h3>
                    <p>
                        기업이나 제품, 서비스를 소개하는 단일 페이지 
                        웹사이트입니다.
                        <br />
                        DB와 관리자 페이지 없이 제작하여 합리적인 비용과
                        빠른 구축이 가능합니다.
                    </p>
                    <Link to="/portfolio/1">자세히 보기</Link>
                </article>

                <article>
                    <h3>2.랜딩페이지(관리형) 제작</h3>
                    <p>
                        DB와 관리자 페이지를 갖추어 고객 정보와 게시물 등의
                        데이터를 관리할 수 있는 웹사이트입니다. 
                        <br />
                        콘텐츠를 직접 등록·수정할 수 있어 지속적인 운영과 
                        관리가 편리합니다.
                    </p>
                    <Link to="/portfolio/2">자세히 보기</Link>
                </article>

                <article>
                    <h3>3.홈페이지 제작</h3>
                    <p>
                        기업의 소개와 사업 정보를 체계적으로 구성하여 
                        고객에게 신뢰감을 전달하는 웹사이트입니다.
                        <br />
                        회사소개, 서비스, 공지사항 등 다양한 정보를 제공하며,
                        필요에 따라 DB와 관리자 기능을 갖출 수 있습니다.
                    </p>
                    <Link to="/portfolio/3">자세히 보기</Link>
                </article>

                <article>
                    <h3>4.온라인 스토어 제작</h3>
                    <p>
                        상품 등록부터 주문, 결제, 배송 관리까지 온라인 판매에
                        필요한 기능을 제공하는 쇼핑몰입니다.
                        <br />
                        고객이 언제 어디서나 상품을 구매할 수 있으며, 관리자
                        페이지를 통해 상품과 주문을 관리할 수 있습니다.
                    </p>
                    <Link to="/portfolio/4">자세히 보기</Link>
                </article>

                <article>
                    <h3>5.업무처리 앱 개발</h3>
                    <p>
                        반복적인 업무를 효율적으로 처리할 수 있도록 업무 절차와
                        데이터 관리를 자동화 하는 웹 애플리케이션입니다.
                        <br />
                        고객·재고·예약·일정 관리 등 업무 특성에 맞는 기능을
                        구현하여 업무 효율성을 높입니다.
                    </p>
                    <Link to="/portfolio/5">자세히 보기</Link>
                </article>
            </div>
            
        </section>
    );
}

export default Portfolio;