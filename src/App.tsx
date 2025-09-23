import React, { useState } from 'react';
import { Navbar, Container, Offcanvas, Nav } from 'react-bootstrap';
import MainContent from './MainContent';
import './App.css';

function App() {
  // Offcanvasメニューの表示/非表示を管理するstate
  const [showMenu, setShowMenu] = useState(false);

  // Offcanvasが閉じられたときにstateを更新するハンドラ
  const handleMenuClose = () => setShowMenu(false);
  // ハンバーガーメニュークリック時にOffcanvasの表示状態をトグルするハンドラ
  // (開いていれば閉じ、閉じていれば開く)
  const handleMenuToggle = () => setShowMenu((prev) => !prev);

  return (
    <div className="App">
      {/* 
        Offcanvasメニューコンポーネント
        - show: メニューの表示状態
        - onHide: メニューが閉じられたときのハンドラ
        - placement="start": 左から表示
        - scroll={true}: メニュー表示中に背景のスクロールを許可
        - backdrop={false}: メニュー表示中に背景のオーバーレイ（暗幕）を表示しない
          (コンテンツをスライドさせるため、オーバーレイは不要)
      */}
      <Offcanvas show={showMenu} onHide={handleMenuClose} placement="start" scroll={true} backdrop={false}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      {/* 
        画面上部の固定ナビゲーションバー
        - bg="dark" variant="dark": ダークテーマ
        - expand={false}: 小さい画面では常に折りたたまれる
        - sticky="top": 画面上部に固定 (CSSで位置調整)
        - このNavbarはスライドさせたくないため、page-wrapperの外に配置
      */}
      <Navbar bg="dark" variant="dark" expand={false}>
        <Container fluid>
          <Navbar.Brand href="#">Top Navbar</Navbar.Brand>
        </Container>
      </Navbar>

      {/* 
        スライドするコンテンツエリアのラッパー
        - showMenuの状態に応じて'menu-open'クラスを付与し、CSSでスライドを制御
        - Navbarの下の白い領域全体をスライドさせるため、Navbarとは別の要素にする
      */}
      <div className={`page-wrapper ${showMenu ? 'menu-open' : ''}`}>
        <main className="main-content-wrapper">
          {/* 
            メインコンテンツコンポーネント
            - ハンバーガーメニュークリック時にOffcanvasをトグルする関数をpropsとして渡す
          */}
          <MainContent onMenuClick={handleMenuToggle} />
        </main>
      </div>
    </div>
  );
}

export default App;