"use client"
import { Space, Button, Typography } from "antd"

function page() {
    return (
        <Space>
            <Space direction="vertical">
                <Typography.Text>Button Types</Typography.Text>
                <Button type="text">Primary Button</Button>
                <Button type="text">Default Button</Button>
                <Button type="text">Dashed Button</Button>
                <Button type="text">Text Button</Button>
                <Button type="text">Link Button</Button>
            </Space>

            <Space direction="vertical">
                <Typography.Text>Normal Button</Typography.Text>
                <Button type="primary">Button</Button>
                <Button type="default">Button</Button>
                <Button type="dashed">Button</Button>
                <Button type="text">Button</Button>
                <Button type="link">Button</Button>
            </Space>

            <Space direction="vertical">
                <Typography.Text>Danger Button</Typography.Text>
                <Button type="primary" danger>Button</Button>
                <Button type="default" danger>Button</Button>
                <Button type="dashed" danger>Button</Button>
                <Button type="text" danger>Button</Button>
                <Button type="link" danger>Button</Button>
            </Space>

            <Space direction="vertical">
                <Typography.Text>Ghost Button</Typography.Text>
                <Button type="primary" ghost>Button</Button>
                <Button type="default" ghost>Button</Button>
                <Button type="dashed" ghost>Button</Button>
                <Button type="text" ghost>Button</Button>
                <Button type="link" ghost>Button</Button>
            </Space>

            <Space direction="vertical">
                <Typography.Text>Disabled Button</Typography.Text>
                <Button type="primary" disabled>Button</Button>
                <Button type="default" disabled>Button</Button>
                <Button type="dashed" disabled>Button</Button>
                <Button type="text" disabled>Button</Button>
                <Button type="link" disabled>Button</Button>
            </Space>
        </Space>
    )
}

export default page
