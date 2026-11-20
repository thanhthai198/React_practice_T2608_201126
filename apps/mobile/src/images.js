// React Native cannot load images from a dynamic string path,
// so map each path used in the shared JSON to a static require().
const images = {
  'image/highschool.png': require('../assets/image/highschool.png'),
  'image/student.png': require('../assets/image/student.png'),
  'image/working.png': require('../assets/image/working.png'),
  'image/reactjs.png': require('../assets/image/reactjs.png'),
  'image/php.png': require('../assets/image/php.png'),
  'image/net.png': require('../assets/image/net.png'),
  'image/python.png': require('../assets/image/python.png'),
  'image/spring.png': require('../assets/image/spring.png'),
  'image/banner.png': require('../assets/image/banner.png'),
}

export default images
