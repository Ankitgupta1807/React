import {Carousel} from "./Carousel";
import {Carousel2} from "./Carousel2";

import img1 from "https://i.pinimg.com/736x/87/c0/89/87c089b27bfb29b3082800970a6c0e1c.jpg";
import img2 from "https://i.pinimg.com/736x/ac/f6/86/acf686325f302682391206af0686ef53.jpg";
import img3 from "https://i.pinimg.com/1200x/48/08/05/4808055ec1e20acfc2a6ab538c893600.jpg";
import img4 from "https://i.pinimg.com/736x/f8/20/7d/f8207dca20eac519be755ae62410fe9b.jpg";

const imageUrls = [img1,img2,img3,img4];

const App = () => {
    return(
        <div className="hf bg72 fyc">
            <h3>Image Carousel with Swiper library</h3>
            <div className="fyc bg71 p3 br2 mt2">
              {
                <div>
                  <Carousel images={imageUrls}/>
                </div>
              }


            </div>
        </div>
    );
};

