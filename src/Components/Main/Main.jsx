import "./Main.css"
import icon1 from "../../assets/icon.png"
import icon2 from "../../assets/icon2.png"
import icon3 from "../../assets/icon3.png"
import icon4 from "../../assets/icon4.png"
import epple from "../../assets/epple.png"
import star from "../../assets/star.png"

const Main = () => {
  return (
   <>
    <div className="m-text">
      <h1>The right plan for when <br /> things don't go as planned</h1>
      <p>Not prepared? You're not alone. Emergency planning is <br /> 
      overwhelming. We work with experts to make the hard parts easy, so <br />
       you can have confidence when it matters most.</p>
    </div>

    <div className="m-img">
      <div className="m1-img">
        <img src={icon1} alt="" />        
        <img src={icon3} alt="" />
      </div>
      <div className="m2-img">
        <img src={icon2} alt="" />        
        <img src={icon4} alt="" />
      </div>
    </div>




     <div className="m-text-card">
      <div className="text-m">
        <h1>We're ready, are you?</h1>
        <p>Here's what people are saying about harbor.</p>
      </div>
      <div className="card-m">
        <div className="card-m2">
          <p>It's beautiful, easy to use, and is <br />
           genuinely growing my confidence <br /> for crisis preparation.</p>
          <img src={star} alt=""  className="img1" />
          <img src={epple} alt=""  className="img2" />
        </div>
        <div className="card-m2">
          <p>This app is something I’ve been <br /> hoping for for a while now. So <br /> I’m excited to be beta testing it.</p>
          <img src={star} alt=""  className="img1" />
          <img src={epple} alt=""   className="img2"/>
        </div>
        <div className="card-m2">
          <p>It’s a great app and I can’t wait to <br /> use it more and see what all <br /> content you add.</p>
          <img src={star} alt=""  className="img1" />
          <img src={epple} alt=""  className="img2" />
        </div>
      </div>
     </div>

    </>
  )
}

export default Main