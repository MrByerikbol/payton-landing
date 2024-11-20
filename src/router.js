import Vue from 'vue';
import Router from 'vue-router';
//components
import Full from '@/containers/Full';
import Landing from '@/containers/Landing';
import Login from '@/components/Login';
import Users from '@/components/Users';
import AfterAuth from '@/components/AfterAuth';
// beginig of the Dagavor
import ProjectForm from '@/components/dag/ProjectForm'
import ProjectList from '@/components/dag/Projects'
import DpadList2 from '@/components/dag/DpadList2'
import DpadList1 from '@/components/dag/DpadList1'

import HomeMain from '@/components/landing/HomeMain'
import RateInfo from '@/components/landing/RateInfo'
import Reg from '@/components/landing/Reg.vue'
import RLogin from '@/components/landing/RLogin.vue'
import BuyCrypto from '@/components/landing/BuyCrypto.vue';
import BrokerBook from '@/components/landing/BrokerBook.vue';
import PersonReg from '@/components/landing/PersonReg.vue';
import OrgReg from '@/components/landing/OrgReg.vue';

Vue.use(Router);
export default new Router({
   
    routes: [
        {
            path: '/login',
            name: 'Login',
            component: Login,
            children: [
                {
                    path: '/',
                    name: 'Login1',
                    component: RLogin,

                },
                {
                    path: '/reg',
                    name: 'Reg',
                    component: Reg,
                    children:[
                        {
                            path: '/reg/person',
                            name: 'PersonReg',
                            component: PersonReg,
                        },
                        {
                            path: '/reg/org',
                            name: 'OrgReg',
                            component: OrgReg,
                        }
                    ]
                }

            ]
        },
        {
            path: '/rate',
            name: 'RateInfo',
            component: RateInfo,
           
        },
        
        {
            path: '/afterauth',
            name: 'AfterAuth',
            component: AfterAuth,
        },
        {
            path: '/landing',
            name: 'Landing',
            component: Landing,
            children: [
                {
                    path: '/',
                    name: 'HomeMain',
                    component: HomeMain,
                },
                {
                    path: '/buy',
                    name: 'BuyCrypto',
                    component: BuyCrypto,
                    children: [
                        
                    ]
                },
                {
                    path: '/book',
                    name: 'BrokerBook',
                    component: BrokerBook,
                    
                }
            ]
        },
        {
            path: '/',
            redirect: '/landing',
            component: Full,
            children: [
                {
                    path: '/users',
                    name: 'Users',
                    component: Users,
                    meta:{requiresAuth:true}
                },

                {
                    path: '/addproject',
                    name: 'AddProject',
                    component: ProjectForm,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/projectlist',
                    name: 'ProjectList',
                    component: ProjectList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/dpadlist1',
                    name: 'DpadList1',
                    component: DpadList1,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/dpadlist2',
                    name: 'DpadList2',
                    component: DpadList2,
                    meta:{requiresAuth:true}
                },
            ]
        }
    ]
})