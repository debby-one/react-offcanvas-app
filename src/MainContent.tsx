import React from 'react';
import { Button, Navbar, Container, Table } from 'react-bootstrap';
import { List } from 'react-bootstrap-icons';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Chart.jsに必要なコンポーネントを登録
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// 親コンポーネントから渡されるpropsの型定義
type MainContentProps = {
  onMenuClick: () => void; // ハンバーガーメニュークリック時に呼び出す関数
};

// グラフ用のデータ
const chartData = {
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [
    {
      label: 'Dataset 1',
      data: [65, 59, 80, 81, 56, 55, 40],
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
    {
      label: 'Dataset 2',
      data: [28, 48, 40, 19, 86, 27, 90],
      backgroundColor: 'rgba(53, 162, 235, 0.5)',
    },
  ],
};

// グラフのオプション
const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Chart.js Bar Chart',
    },
  },
};

// 表形式のデータ
const tableData = [
  { month: 'January', dataset1: 65, dataset2: 28 },
  { month: 'February', dataset1: 59, dataset2: 48 },
  { month: 'March', dataset1: 80, dataset2: 40 },
  { month: 'April', dataset1: 81, dataset2: 19 },
  { month: 'May', dataset1: 56, dataset2: 86 },
  { month: 'June', dataset1: 55, dataset2: 27 },
  { month: 'July', dataset1: 40, dataset2: 90 },
];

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
        <h1>Dashboard</h1>
        <p>This page displays data in a table and a chart.</p>

        <h2 className="mt-4">Data Table</h2>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Month</th>
              <th>Dataset 1</th>
              <th>Dataset 2</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index}>
                <td>{row.month}</td>
                <td>{row.dataset1}</td>
                <td>{row.dataset2}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <h2 className="mt-4">Data Chart</h2>
        <Bar options={chartOptions} data={chartData} />
      </div>
    </div>
  );
}

export default MainContent;
