import React from 'react';
import { Button, Navbar, Container } from 'react-bootstrap';
import { List } from 'react-bootstrap-icons';

// 親コンポーネントから渡されるpropsの型定義
type MainContentProps = {
  onMenuClick: () => void; // ハンバーガーメニュークリック時に呼び出す関数
};

function MainContent({ onMenuClick }: MainContentProps) {
  return (
    <div className="p-3 h-100">
      {/* 
        メインコンテンツエリア内のナビゲーションバー
        - ハンバーガーメニューボタンを配置
        - ボタンクリック時に親から渡されたonMenuClick関数を呼び出す
          (これにより、親コンポーネントのOffcanvas表示状態がトグルされる)
      */}
      <Navbar bg="light" expand={false}>
        <Container fluid>
          <Button variant="outline-secondary" onClick={onMenuClick}>
            <List size={24} /> {/* ハンバーガーアイコン */}
          </Button>
          <Navbar.Brand>Main Content Area</Navbar.Brand>
        </Container>
      </Navbar>

      {/* メインコンテンツの表示領域 */}
      <div className="mt-4">
        <h1>Welcome to the Main Area</h1>
        <p>
          This is the main content of your application. The Offcanvas menu will open and close within this area.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh. Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam.
        </p>
      </div>
    </div>
  );
}

export default MainContent;
