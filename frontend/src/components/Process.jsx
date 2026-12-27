import "./Process.css";

function Process() {
    return (
        <section id="process">
            <h2>개발 제작 과정</h2>

            <p>상담부터 제작 완료까지 체계적으로 진행합니다.</p>

            <div>
                <article>
                    <span>01</span>
                    <h3>상담 및 기획</h3>
                    <p>고객의 요구사항과 제작 방향을 정합니다.</p>
                </article>

                <article>
                    <span>02</span>
                    <h3>디자인 및 개발</h3>
                    <p>협의된 내용에 따라 웹사이트를 제작합니다.</p>
                </article>

                <article>
                    <span>03</span>
                    <h3>테스트 및 수정</h3>
                    <p>완성된 결과물을 확인하고 필요한 부분을 수정합니다.</p>
                </article>

                <article>
                    <span>04</span>
                    <h3>배포 및 완료</h3>
                    <p>웹사이트를 배포하고 최종 완료합니다.</p>
                </article>
            </div>
        </section>
    );
}

export default Process;