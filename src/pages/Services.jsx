import Aside from '../components/Aside';
import Header from '../components/Header';
import Card from '../components/Card';

const Services = function() {
    return (
        <main className="home">
            <Aside />
            <div className="right-column">
                <Header />
                <section className="main">
                    <Card />
                    <Card />
                </section>
            </div>
        </main>
    )
}

export default Services;