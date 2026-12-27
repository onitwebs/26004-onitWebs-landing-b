import {Link} from "react-router-dom";
import "./CTA.css";

function CTA() {
    return (
        <section id="contact">
            <h2>웹사이트 광고가 필요하신가요?</h2>

            <p>
                사업목적과 필요한 기능을 알려주시면
                <br />
                제작 범위와 비용을 상담해 드립니다.
            </p>

            <Link to="/contact">제작 문의하기</Link>

        </section>
    );
}

export default CTA;