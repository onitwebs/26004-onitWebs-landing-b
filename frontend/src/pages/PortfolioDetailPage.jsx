import { Link, useParams } from "react-router-dom";

// ID기반 동적 상세페이지 (Dynamic Detail Page:DDP)
function PortfolioDetailPage() {
    const { id } = useParams();

    const portfolio = {
        1: {},
        2: {},
        3: {},
        4: {},
        5: {},
    }

    const currentPortfolio = portfolio[id];

    if (!currentPortfolio) {}

    return (
        <section>

        </section>
    );
}

export default PortfolioDetailPage;