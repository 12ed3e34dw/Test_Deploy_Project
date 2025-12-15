"use client";
import ShaderBackground from "@/src/fonts/ShaderBackground";
import Page from "../src/page/Main/Page";

export default function Home() {
    return (
        <div style={{ position: "relative" }}>
            <ShaderBackground style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }} />
        </div>
    );
}
