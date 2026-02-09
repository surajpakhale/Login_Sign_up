import { useNavigate } from "react-router-dom";
import Navbarfor from "./Navbar";

function Home(){
    const navigate = useNavigate();

   const logout=()=>{
    localStorage.removeItem("user");
    navigate("/");
   }

    return(
        <div >
            <Navbarfor/>
           <div className="but">
             <h5 style={{color :"white", fontSize:"20px"}}>Welcome to our page !!</h5>
             <button className="btn btn-primary forbut " onClick={logout}> Logout</button>
           </div>
        <br></br>

            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero modi officia esse expedita at placeat quos sunt culpa? Deserunt maxime tenetur aliquid? Saepe laudantium explicabo totam quidem praesentium tempore fugit libero, dicta ratione, suscipit laborum doloribus officia magni minima accusantium sint quod deserunt illum exercitationem dignissimos aliquid voluptates sunt! Quisquam, quod! Modi deserunt amet, qui incidunt aut quae vel similique minima eos eaque animi temporibus, dolores exercitationem illum tenetur debitis eligendi cupiditate, optio quo adipisci ipsa dicta laudantium recusandae quibusdam. Distinctio ipsum temporibus, est repellat adipisci incidunt optio numquam odit ut sunt atque et error sit nihil obcaecati eius delectus at itaque? Expedita possimus dolor cumque vero, suscipit ratione quod laboriosam quas, ex illum voluptate! Quos harum possimus esse exercitationem necessitatibus veniam, cum voluptatem temporibus adipisci aut nobis eaque qui magni minus rem consequuntur quaerat. Reprehenderit quos consequatur fugiat autem hic totam excepturi provident. Commodi omnis quod expedita dolor maiores, ullam est enim quasi ad deleniti, quaerat modi ut laudantium consequatur magni molestias placeat fuga, odit fugiat ipsa aliquam temporibus! Dolorem quia at repudiandae modi voluptatibus nobis perspiciatis odit cum sapiente reiciendis maxime dicta sint repellat totam sed, molestias impedit animi reprehenderit. Corrupti maiores adipisci reprehenderit, doloremque dicta magni obcaecati?</p>

        </div>

    )
}
export default Home;