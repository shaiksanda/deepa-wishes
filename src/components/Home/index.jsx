import Header from "../Header"
import Footer from "../Footer"
import Cookies from 'js-cookie';
import ProtectedModal from '../ProtectedModal';
import { ToastContainer } from 'react-toastify';

import "./index.css"

const Home = () => {
    const token = Cookies.get('jwt_token');
    const homeStyle = {
        pointerEvents: !token ? 'none' : 'auto',
        filter: !token ? 'blur(5px)' : 'none',
        transition: 'all 0.3s ease',
    };
    return (
        <ProtectedModal>
            <ToastContainer position="top-right" autoClose={3000} />
            <div style={homeStyle} className="app-container">
                <Header />
                <main>
                    <ul  className="text-container">
                        <li>🌸 “Deepa, your kindness has shaped more than my mind — it’s touched my heart.”</li>
                        <li>✨ “You’re not just a teacher, you’re a guide, a friend, and an inspiration.”</li>
                        <li>❤️ “On this day, I just want to say: I’ll always be grateful for you.”</li>
                    </ul>
                    <div className="img-container">
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIF.pKT1KTKcaAzREcCgHgpnqw%3Fpid%3DApi&f=1&ipt=06b91c270de5d8140c40394a5b79ea197d71bbc96682dd35c05644865035ab52&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.UtGAkdPLiSQ66VjJv3SkCgHaE4%3Fpid%3DApi&f=1&ipt=275329e214fed571103501b8b2d6d1c2f64bad3b0e344813b59e50ad788257f0&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.hindustantimes.com%2Fht-img%2Fimg%2F2023%2F09%2F04%2Foriginal%2FHTD_2_1693824492926.jpg&f=1&nofb=1&ipt=af6edc576ea91495b9637d2ecee11cc031865600e135aca108e6bca65692b890" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIF.ZiwfGN1JBEfrut66%252be%252b2YQ%26r%3D0%26pid%3DApi&f=1&ipt=c398302316bc107b842fd30d0002f3d46549b354a76b8d6e4b8e798285f38bab&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fthfvnext.bing.com%2Fth%2Fid%2FOIP.MetkexchmlOBKrepLhMmCQHaEL%3Fcb%3Dthfvnext%26pid%3DApi&f=1&ipt=c2ed35951940e7a434180b122caa23925c17ff2e1b1d8b5ce3bb1220f2c98536&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fthfvnext.bing.com%2Fth%2Fid%2FOIP.N06YlwYLBxEkJf4lAlWsmgHaHa%3Fcb%3Dthfvnext%26pid%3DApi&f=1&ipt=4e52d1e2177a5207f47bb7aa43664588061d15830be59a9e397026b157700e89&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.Q7fjoUtO7rCT2Y7_P6UJHAHaEK%3Fr%3D0%26pid%3DApi&f=1&ipt=9a7509de3b6b61e9a43b5b49189858f5fe743af8cf81f70d551ef880ae4d1034&ipo=images" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.news9live.com%2Fwp-content%2Fuploads%2F2023%2F09%2FTeachers-Day-card.png%3Fw%3D1200%26enlarge%3Dtrue&f=1&nofb=1&ipt=6d216be3723ee6b951c4546f96fc235ca25b9943f69d47d0a4587f06b5b8bf11" alt="" />
                        <img className="img" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIF.x8kplDohwX%252bx8uEpMDQi7g%26pid%3DApi&f=1&ipt=c03428e001675015f770f5d1759722d26aef20e3983b65ef4a06cc51e259e365&ipo=images" alt="" />
                    </div>
                    <div>
                        <h1 className="heart-felt-heading">🌸 “Deepa, I feel so lucky to have you as my mentor — your guidance has shaped me in ways words can’t fully express.</h1>
                        <h1 className="heart-felt-heading">✨ “You’ve been like a sister, a mother, and a guide — your pure love taught me how to face life’s toughest situations.</h1>
                        <h1 className="heart-felt-heading">💖 “You didn’t just teach me to be successful, you taught me how to live happily, gracefully, and with integrity.</h1>
                        <h1 className="heart-felt-heading">🌷 “Watching you, I learned how to build character, stay patient, and handle challenges with courage.</h1>
                        <h1 className="heart-felt-heading">💫 “I may not always find the right words, but from the bottom of my heart, know that your care and guidance mean everything to me.</h1>
                        <h1 className="heart-felt-heading">❤️ “I pray for your happiness, health, and peace — may you enjoy every moment with Divyansh and live life to the fullest.</h1>
                    </div>

                    <div className="img-container">
                        <img className="img" src="https://res.cloudinary.com/dq4yjeejc/image/upload/v1757057241/Screenshot_2025-09-05_125632_f850ms.png" alt="" />
                        <img className="img" src="https://res.cloudinary.com/dq4yjeejc/image/upload/v1757057151/Screenshot_2025-09-05_125541_sw4gdy.png" alt="" />
                        <img className="img" src="https://res.cloudinary.com/dq4yjeejc/image/upload/v1757057238/Screenshot_2025-09-05_125702_xwzf9g.png" alt="" />
                        <img className="img" src="https://res.cloudinary.com/dq4yjeejc/image/upload/v1757057240/Screenshot_2025-09-05_125647_huirmr.png" alt="" />
                    </div>
                    <h1 className="heart-felt-heading">💖 Deepa, you are not just my mentor, but a true blessing — these memories are a small reflection of the love and care you’ve shared.</h1>
                    <h1 className="heart-felt-heading">🌟 I know this website is not perfect and may not look amazing, but I spent a lot of time making it just for you. Every part of it is made with care and love, and that is what matters the most to me.</h1>
                    <h1 className="heart-felt-heading">💖 Even in this busy life, I took time to make something special for you. The result may not be perfect, but my effort, my heart, and the thought behind it are all for you, and that makes me proud.</h1>
                </main>
                <Footer />
            </div>
        </ProtectedModal>
    );
};

export default Home;