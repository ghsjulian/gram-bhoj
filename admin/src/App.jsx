import React, { useState, useEffect } from "react";
import {
	BrowserRouter as Router,
	Routes,
	Route,
	Navigate
} from "react-router-dom";
import useAuth from "./store/useAuth";
import IsAdmin from "./middlewares/IsAdmin"
import NotFound from "./pages/NotFound"
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import SetNewPassword from "./pages/SetNewPassword";
import Layout from "./layouts";
import Dashboard from "./pages/Dashboard";
import Customer from "./pages/Customer";
import AddFood from "./pages/AddFood";
import EditFood from "./pages/EditFood";
import Foods from "./pages/Foods";

const App = () => {
	const { admin, checkAuth, isAdmin } = useAuth();
	useEffect(() => {
		checkAuth();
		if (!isAdmin) {
			<Navigate to='/admin-login' replace />;
		}
	}, [admin, isAdmin, checkAuth]);

	return (
		<Router>
			<Routes>
				<Route
					path='/'
					element={
						<IsAdmin>
							<Layout />
						</IsAdmin>
					}>
					<Route
						index
						path=''
						element={
							<IsAdmin>
								<Dashboard />
							</IsAdmin>
						}
					/>
					<Route
						path='customers'
						element={
							<IsAdmin>
								<Customer />
							</IsAdmin>
						}
					/>
					<Route
						path='add-food'
						element={
							<IsAdmin>
								<AddFood />
							</IsAdmin>
						}
					/>
					<Route
						path='edit-food'
						element={
							<IsAdmin>
								<EditFood />
							</IsAdmin>
						}
					/>
					<Route
						path='food-items'
						element={
							<IsAdmin>
								<Foods />
							</IsAdmin>
						}
					/>
				</Route>
				<Route
					path='/admin-login'
					element={
						admin && isAdmin ? (
							<Navigate to='/' replace />
						) : (
							<Login />
						)
					}
				/>
				<Route
					path='/reset-password'
					element={
						admin && isAdmin ? (
							<Navigate to='/' replace />
						) : (
							<ResetPassword />
						)
					}
				/>
				<Route
					path='/set-new-password'
					element={
						admin && isAdmin ? (
							<Navigate to='/' replace />
						) : (
							<SetNewPassword />
						)
					}
				/>
				<Route path="*" element={<NotFound/>}/>
			</Routes>
		</Router>
	);
};

export default App;
