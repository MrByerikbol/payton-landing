import Vue from 'vue';
import Router from 'vue-router';
//components
import Full from '@/containers/Full';
import Login from '@/components/Login';
import Users from '@/components/Users';
import AfterAuth from '@/components/AfterAuth';
// beginig of the Dagavor
import ProjectForm from '@/components/dag/ProjectForm'
import ProjectList from '@/components/dag/Projects'
import DpadList2 from '@/components/dag/DpadList2'
import DpadList1 from '@/components/dag/DpadList1'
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
            redirect: '/login',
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