import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { VscGitPullRequestCreate } from "react-icons/vsc";
import { BsCartCheck } from "react-icons/bs";
import { MdOutlineCategory } from "react-icons/md";
import { MdMenuBook } from "react-icons/md";
import { RiDashboard3Line } from "react-icons/ri";
import { HiOutlineUsers } from "react-icons/hi2";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { SiSimpleanalytics } from "react-icons/si";
import { IoFastFoodOutline } from "react-icons/io5";
import useUI from "../store/useUI";

const Sidebar = () => {
	const location = useLocation();
	const [path, setPath] = useState("");
	const { isMenu, setMenu } = useUI();
	useEffect(() => {
		setPath(location.pathname);
	}, [location]);

	return (
		<div className={`sidebar ${isMenu && "active"}`} id='sidebar'>
			<div className='sidebar-header'>
				<div className='logo'>GramBhoj</div>
			</div>
			<div className='nav-menu'>
				<NavLink onClick={setMenu} 
					to='/'
					className={`nav-item ${path === "/" ? "active" : ""}`}>
					<span>
						<RiDashboard3Line
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Dashboard</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='menu'
					className={`nav-item ${path === "/menu" ? "active" : ""}`}>
					<span>
						<MdMenuBook size={20} style={{ marginTop: ".3rem" }} />
					</span>{" "}
					<span className='nav-text'>Menu</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='add-food'
					className={`nav-item ${path === "/add-food" ? "active" : ""}`}>
					<span>
						<VscGitPullRequestCreate
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Add Foods</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='food-items'
					className={`nav-item ${path === "/food-items" ? "active" : ""}`}>
					<span>
						<IoFastFoodOutline
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Food Items</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='categories'
					className={`nav-item ${path === "/categories" ? "active" : ""}`}>
					<span>
						<MdOutlineCategory
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Categories </span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='orders'
					className={`nav-item ${path === "/orders" ? "active" : ""}`}>
					<span>
						<BsCartCheck size={20} style={{ marginTop: ".3rem" }} />
					</span>{" "}
					<span className='nav-text'>Orders</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='deliveries'
					className={`nav-item ${path === "/deliveries" ? "active" : ""}`}>
					<span>
						<CiDeliveryTruck
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Deliveries</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='customers'
					className={`nav-item ${path === "/customers" ? "active" : ""}`}>
					<span>
						<HiOutlineUsers
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Customers</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='analytics'
					className={`nav-item ${path === "/analytics" ? "active" : ""}`}>
					<span>
						<SiSimpleanalytics
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Analytics</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					id='logout-link'
					to='/logout'
					className={`nav-item ${path === "/logout" ? "active" : ""}`}>
					<span>
						<RiLogoutCircleRLine
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Logout</span>
				</NavLink>
				<NavLink onClick={setMenu} 
					to='settings'
					className={`nav-item ${path === "/settings" ? "active" : ""}`}>
					<span>
						<IoSettingsOutline
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Settings</span>
				</NavLink>
			</div>
		</div>
	);
};

export default Sidebar;
