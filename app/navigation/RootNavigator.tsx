import React from 'react'
import { AuthProvider, useAuth } from '../context/AuthContext'
import AppNavigator from './AppNavigator'
import AuthNavigator from './AuthNavigator'

const NavigatorContent = () => {
	const { token } = useAuth()
	return token ? <AppNavigator /> : <AuthNavigator />
}

const RootNavigator = () => {
	return (
		<AuthProvider>
			<NavigatorContent />
		</AuthProvider>
	)
}

export default RootNavigator