Đây là mono project có thể chạy được cả web và app(dùng expo)
các bước chạy cho từng môi trường như sau

yarn install
yarn web        # app web → http://localhost:5173
yarn mobile     # Expo, quét QR bằng app Expo Go trên điện thoại
yarn android    # mở trên máy ảo Android
yarn ios        # mở trên máy ảo ios(trước khi chạy cần pod install trước)