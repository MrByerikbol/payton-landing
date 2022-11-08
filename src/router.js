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
import Hall from '@/components/ecarnet/hall/Hall';
import ObjectModal from '@/components/ecarnet/ObjectModal'
import InternationalHallMap from '@/components/ecarnet/InternationalHallMap'
import CourseModule from '@/components/lms/CourseModule'
import Server from '@/components/lms/Server'
import Labs from '@/components/lms/Lab'
import Lectures from '@/components/lms/Lecture'
import Video from '@/components/lms/Video'
//begining of the landing page of system
import Landing from '@/containers/Landing';
import Intro from '@/components/lmslanding/Intro';
import AssignedCourse from '@/components/lmslanding/AssignedCourse';

import Course from '@/components/lmslanding/Course';
import ContentView from '@/components/lmslanding/ContentView';
import Lab from '@/components/lmslanding/Lab';
import LabIntro from '@/components/lmslanding/LabIntro';
import LectureView from '@/components/lmslanding/LectureView';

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
            path:'/landing',
            redirect:'/intro',
            component: Landing,
            children: [
                {
                    path:'/intro',
                    name:'Intro',
                    component: Intro

                },
                {
                    path:'/assigned',
                    name:'AssignedCourse',
                    component: AssignedCourse,
                    meta:{requiresAuth:true}

                },
                {
                    path:'/course/:courseId',
                    name:'Course',
                    component: Course,
                    children: [
                        {
                            path:'/course/:courseId/contentview/:contenttype/:contentid',
                            name:'ContentView',
                            component:ContentView
                        }
                        
                    ]
                },
                {
                    path:'/lab/:moduleId',
                    name:'Lab',
                    component: Lab,
                    // children: [
                    //     {
                    //         path:'/course/:courseId/contentview/:contenttype/:contentid',
                    //         name:'ContentView',
                    //         component:ContentView
                    //     }
                        
                    // ]
                },
                {
                    path:'/labintro/:moduleId',
                    name:'LabIntro',
                    component: LabIntro
                },
                {
                    path:'/lectureview/:lectureId',
                    name:"LectureView",
                    component: LectureView
                }
            ]
        },
        {
            path: '/',
            redirect: '/intro',
            component: Full,
            children: [
                {
                    path: '/users',
                    name: 'Users',
                    component: Users,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/acourse',
                    name: 'Course',
                    component: CourseModule,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/servers',
                    name: 'Server',
                    component: Server,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/labs',
                    name: 'Labs',
                    component: Labs,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/lectures',
                    name: 'Lectures',
                    component: Lectures,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/video',
                    name: 'Video',
                    component: Video,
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
                    path: '/hall',
                    name: 'InternationalHallMap',
                    component: InternationalHallMap,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/listhall',
                    name: 'listhall',
                    component: Hall,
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