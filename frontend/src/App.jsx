import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom"
import AuthLayout from './components/auth/Layout'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import AdminLayout from './components/admin/Layout'
import AdminDashboard from './pages/admin/Dashboard'
import AdminFeatures from './pages/admin/Features'
import AdminOrders from './pages/admin/Orders'
import AdminProducts from './pages/admin/Products'
import ShoppingLayout from './components/shopping/Layout'
import ShoppingAccount from './pages/shopping/Account'
import ShoppingCheckout from './pages/shopping/Checkout'
import SearchProducts from './pages/shopping/Search'
import ShoppingHome from './pages/shopping/Home'
import ShoppingListing from './pages/shopping/Listing'
import PaymentSuccess from './pages/shopping/PaymentSuccess'
import PaypalReturn from './pages/shopping/PaypalReturn'
import UnauthPage from './pages/unauth-page/index.jsx'
import NotFound from './pages/not-found/index.jsx'
import CheckAuth from './components/common/CheckAuth'
import { Toaster } from "@/components/ui/toast";
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from "react";
import { checkAuth } from "./store/auth-Slice/index";
import { Skeleton } from "@/components/ui/skeleton"



const App = () => {

  const { isAuthenticated, user, isLoading } = useSelector(state => state.auth)


  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) return <Skeleton className="h-5 w-25 rounded-full" />

  return (
    <div className='flex flex-col overflow-hidden bg-white'>
      <Routes>

        {/*----------------- Auth routes -----------------------*/}

        <Route path="/auth" element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AuthLayout />
          </CheckAuth>
        }>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
        </Route>

        {/*-------------- Admin routes -----------------------*/}

        <Route path='/admin' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AdminLayout />
          </CheckAuth>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="features" element={<AdminFeatures />} />
        </Route>


        {/*--------------- Shop routes -----------------------*/}

        <Route path="/" element={<Navigate to="/shop/home" replace />} />

        <Route path="/shop" element={<ShoppingLayout />}>

          {/* Public routes - No login required */}

          <Route path="home" element={<ShoppingHome />} />
          <Route path="listing" element={<ShoppingListing />} />
          <Route path="search" element={<SearchProducts />} />

          {/* Protected routes - Login required */}

          <Route
            path="checkout"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <ShoppingCheckout />
              </CheckAuth>
            }
          />

          <Route
            path="account"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <ShoppingAccount />
              </CheckAuth>
            }
          />

          <Route
            path="paypal-return"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <PaypalReturn />
              </CheckAuth>
            }
          />

          <Route
            path="payment-success"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <PaymentSuccess />
              </CheckAuth>
            }
          />

        </Route>

        <Route path="/unauth-page" element={<UnauthPage />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
      <Toaster />
    </div>
  )
}

export default App