import { Layout, Row, Col, Spin, Alert, Card } from "antd";
import useData from "./hooks/useData";
import { TableList } from "./components/TableList";
import Map from "./components/Map";
import CreateAppealForm from "./components/CreateAppealForm";

const { Header, Content } = Layout;

export default function App() {
  const { data, loading, error } = useData();
  // console.log(data);

  if (loading) return <Spin fullscreen />;
  if (error) return <Alert type="error" message={error.message} />;

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ color: "#fff", fontSize: 18 }}>Обращения граждан</Header>

      <Content style={{ padding: 24 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} xl={7}>
            <Card title="Карта обращений">
              <Map data={data} />
            </Card>
          </Col>

          <Col xs={24} xl={9}>
            <Card title="Список обращений">
              <TableList data={data} />
            </Card>
          </Col>
          <Col xs={24} xl={8}>
            <Card title="Новое обращение">
              <CreateAppealForm />
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}
