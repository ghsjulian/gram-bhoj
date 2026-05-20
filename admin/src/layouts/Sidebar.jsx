import React from "react";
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
import useUI from "../store/useUI";

const Sidebar = () => {
	const { isMenu } = useUI();

	return (
		<div className={`sidebar ${isMenu && "active"}`} id='sidebar'>
			<div className='sidebar-header'>
				<div className='logo'>GramBhoj</div>
			</div>
			<div className='nav-menu'>
				<a href='#' className='nav-item active'>
					<span>
						<RiDashboard3Line
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Dashboard</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<MdMenuBook size={20} style={{ marginTop: ".3rem" }} />
					</span>{" "}
					<span className='nav-text'>Menu</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<VscGitPullRequestCreate
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Create Product</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<MdOutlineCategory
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Categories </span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<BsCartCheck size={20} style={{ marginTop: ".3rem" }} />
					</span>{" "}
					<span className='nav-text'>Orders</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<CiDeliveryTruck
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Delivery</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<HiOutlineUsers
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Customers</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<SiSimpleanalytics
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Analytics</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<RiLogoutCircleRLine
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Logout</span>
				</a>
				<a href='#' className='nav-item'>
					<span>
						<IoSettingsOutline
							size={20}
							style={{ marginTop: ".3rem" }}
						/>
					</span>{" "}
					<span className='nav-text'>Settings</span>
				</a>
			</div>
		</div>
	);
};

export default Sidebar;
