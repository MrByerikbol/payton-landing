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
import Identify from '@/components/landing/Identify.vue'
import BankInfo2 from '@/components/landing/BankInfo2.vue'
import Profile from '@/components/landing/Profile.vue'
import BuyCrypto from '@/components/landing/BuyCrypto.vue';
import BrokerBook from '@/components/landing/BrokerBook.vue';
import Settings from '@/components/landing/Settings.vue';
import PersonReg from '@/components/landing/PersonReg.vue';
import PersonReg1 from '@/components/landing/PersonReg1.vue';
import OrgReg from '@/components/landing/OrgReg.vue';
import ContentMore from '@/components/landing/ContentMore.vue';
import About from '@/components/landing/About.vue';
import DocList from './components/landing/DocList.vue';
import PdfViewer from './components/landing/PdfViewer.vue';
import Risk from './components/landing/Risk.vue';
import MyProfile from './components/landing/MyProfile.vue';
import Identification from './components/landing/Identification.vue'
import UserTransaction from './components/landing/UserTransaction.vue';
import UserWallet from './components/landing/UserWallet.vue';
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
                            component: PersonReg1,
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
                    path: "/contentmore",
                    name: "ContentMore",
                    component:ContentMore,
                },
                {
                    path: "/pdfviewer",
                    name: "PdfViewer",
                    component:PdfViewer,
                },
                {
                    path: "/about",
                    name: "About",
                    component:About,
                },
                {
                    path: "/policy",
                    name: "Policy",
                    component:() => import('./components/landing/Policy.vue'),
                },
                {
                    path: '/commission',
                    name: 'Commission',
                    component: () => import('./components/landing/Commission.vue'),
                },
                {
                    path: '/risk',
                    name: 'Risk',
                    component: Risk,
                },
                {
                    path: '/doclist',
                    name: 'DocList',
                    component: DocList,
                },
                {
                    path: '/buy/:exType',
                    name: 'BuyCrypto',
                    component: BuyCrypto,
                    children: [
                        
                    ]
                },
                {
                    path: '/book',
                    name: 'BrokerBook',
                    component: BrokerBook,
                    
                },
                {
                    path: '/usertransactions',
                    name: 'UserTransaction',
                    component: UserTransaction,
                },
                {
                    path: '/userwallet',
                    name: 'UserWallet',
                    component: UserWallet,
                },
                {
                    path:'/digitalwallet',
                    name:'DigitalWallet',
                    component: () => import('./components/landing/DigitalWallet.vue'),
                },
                {
                    path: '/myprofile',
                    name: 'MyProfile',
                    component: MyProfile,
                },
                {
                    path: "/identification/:type",
                    name: "Identification",
                    component:Identification
                },

                {
                    path: '/bankinfo',
                    name: 'BankInfo2',
                    component: BankInfo2,
                },
                {
                    path: '/settings',
                    name: 'Settings',
                    component: Settings,
                    children:[
                        {
                            path: '/identify',
                            name: 'Identify',
                            component: Identify,
                        },
                        {
                            path: '/profile',
                            name: 'Profile',
                            component: Profile,
                        }
                    ]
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