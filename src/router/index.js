import Vue from 'vue'
import VueRouter from 'vue-router'

import LoginView from '../views/LoginView.vue'
import MainView from '../views/MainView.vue'

Vue.use(VueRouter)

const routes = [
	{
		path: '/',
		name: 'login',
		component: LoginView
	},
	{
		path: '/main',
		name: 'main',
		component: MainView
	}
]

const router = new VueRouter({
	mode: 'history',
	base: process.env.BASE_URL,
	routes
})

router.beforeEach((to, from, next) => {
	const nextRoute = ['/main'];
	let isLogin = localStorage.getItem('loged');
	if (nextRoute.indexOf(to.path) >= 0) {
		if (!isLogin) {
			router.push({
				path: '/'
			})
			location.reload();
		}
	}
	if (to.path === '/') {
		if (isLogin) {
			router.push({
				path: '/main'
			});
			location.reload();
		}
	}
	next();
});

export default router
