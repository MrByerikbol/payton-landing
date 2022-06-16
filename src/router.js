import Vue from 'vue';
import Router from 'vue-router';
//components
import Full from '@/containers/Full';
import Login from '@/components/Login';
import Users from '@/components/Users';
import AfterAuth from '@/components/AfterAuth';
import Objects from '@/components/ecarnet/Objects';
import News from '@/components/ecarnet/news/News';
import Forum from '@/components/ecarnet/forum/Forum';
import Transit from '@/components/ecarnet/transit/Transit';
import Port from '@/components/ecarnet/port/Port';
import ObjectModal from '@/components/ecarnet/ObjectModal'
Vue.use(Router);
export default new Router({
   
    routes: [
        {
            path: '/login',
            name: 'Login',
            component: Login,
        },
        {
            path: '/afterauth',
            name: 'AfterAuth',
            component: AfterAuth,
        },
        {
            path: '/',
            redirect: '/users',
            
            component: Full,
            children: [
                {
                    path: '/users',
                    name: 'Users',
                    component: Users,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/objects',
                    name: 'Objects',
                    component: Objects,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/transit',
                    name: 'Transit',
                    component: Transit,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/port',
                    name: 'Port',
                    component: Port,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/map/:id',
                    name: 'Map',
                    component: ObjectModal,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/news',
                    name: 'News',
                    component: News,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/forum',
                    name: 'Forum',
                    component: Forum,
                    meta:{requiresAuth:true}
                }
            ]
        }
    ]
})