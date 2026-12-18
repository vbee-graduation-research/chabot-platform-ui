'use client';

import { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import Button from '@/components/ui/button';
import { useNodeConfiguration } from '@/hooks/use-node-configuration';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
import { runMockNodeTest } from '@/utils/mock-node-test';
import { formatNodeJson } from '@/utils/format-node-json';
import DraftNotice from './draft-notice';
import {
  CoreParameterFields,
  OptionalParameterFields,
} from './node-parameter-fields';
import NodeTestPanel, { JsonInput, JsonOutput } from './node-test-panel';
import OptionalParameterMenu from './optional-parameter-menu';
import WorkflowNodeCard from './workflow-node-card';

const tabs = ['Tham số', 'Đầu vào', 'Đầu ra'];

export default function NodeConfigurationScreen({
  type,
  initial,
  onSave,
}: {
  type: NodeType;
  initial?: NodeConfiguration;
  onSave?: (configuration: NodeConfiguration) => void;
}) {
  const form = useNodeConfiguration(type, initial, !initial);
  const { definition, configuration } = form;
  const [tab, setTab] = useState('Tham số');
  const [menuOpen, setMenuOpen] = useState(false);
  const [input, setInput] = useState(() =>
    formatNodeJson(definition.sampleInput),
  );
  const [decision, setDecision] = useState('approved');
  const [test, setTest] = useState(() => ({
    configuration,
    input,
    decision,
    result: runMockNodeTest(type, configuration, input, decision),
  }));
  const [saved, setSaved] = useState<NodeConfiguration | null>(null);
  const [running, setRunning] = useState(false);
  const changed =
    test.configuration !== configuration ||
    input !== test.input ||
    decision !== test.decision;

  function validate() {
    if (form.validate()) return true;
    setTab('Tham số');
    return false;
  }

  async function runTest() {
    if (validate()) {
      setRunning(true);
      await new Promise((resolve) => setTimeout(resolve, 300));
      setTest({
        configuration,
        input,
        decision,
        result: runMockNodeTest(type, configuration, input, decision),
      });
      setRunning(false);
    }
  }

  function saveConfiguration() {
    if (validate()) {
      setSaved(configuration);
      onSave?.(configuration);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-cp-8 bg-cp-bg px-cp-4 pt-cp-8 pb-cp-10 text-cp-text sm:px-cp-12">
      <header className="flex min-h-32 w-full flex-col justify-start gap-cp-1 rounded-cp-md bg-cp-brand px-cp-6 pt-[22px] text-black">
        <p className="text-label-m">CHATBOT PLATFORM / WORKFLOW</p>
        <h1 className="text-[34px] leading-tight font-bold uppercase">
          {definition.title}
        </h1>
      </header>
      <section className="flex w-full max-w-[936px] flex-col gap-cp-3">
        <h2 className="text-label-m">NODE TRÊN WORKFLOW</h2>
        <div className="flex flex-col items-start gap-cp-6 rounded-cp-md border border-cp-border bg-cp-surface p-cp-6 sm:flex-row sm:items-center">
          <div className="w-full shrink-0 sm:w-[340px]">
            <WorkflowNodeCard definition={definition} />
          </div>
          <div className="min-w-0 flex-1 space-y-cp-2">
            <h3 className="text-label-l">{definition.detailTitle}</h3>
            <p className="text-body-s text-cp-subtle">
              {definition.detailDescription}
            </p>
            <p className="text-meta-s text-cp-subtle">
              {definition.detailPorts ?? definition.ports}
            </p>
          </div>
        </div>
      </section>
      <section className="flex w-full max-w-[936px] flex-col gap-cp-3">
        <h2 className="text-label-m">CẤU HÌNH NODE</h2>
        <div className="flex flex-col gap-cp-6 rounded-cp-md border border-cp-border bg-cp-surface p-cp-4 sm:p-cp-6">
          <nav aria-label="Cấu hình node" className="flex gap-cp-2 sm:gap-cp-6">
            {tabs.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={tab === name}
                onClick={() => setTab(name)}
                className={`h-11 cursor-pointer px-cp-2 text-label-m sm:px-cp-4 ${tab === name ? 'border-b-2 border-cp-accent text-cp-link' : 'text-cp-muted'}`}
              >
                {name}
              </button>
            ))}
          </nav>
          {tab === 'Tham số' && (
            <>
              <section className="flex flex-col gap-cp-4">
                <div className="space-y-cp-1">
                  <h3 className="text-label-l">Tham số cốt lõi</h3>
                  <p className="text-body-s text-cp-subtle">
                    Cấu hình cơ bản bắt buộc để node hoạt động.
                  </p>
                </div>
                <CoreParameterFields type={type} form={form} columns />
              </section>
              <hr className="border-cp-border" />
              <section className="flex flex-col gap-cp-4">
                <div className="relative flex flex-wrap items-center justify-between gap-cp-3">
                  <div className="space-y-cp-1">
                    <h3 className="text-label-l">Tham số tùy chọn</h3>
                    <p className="text-body-s text-cp-subtle">
                      Bật hoặc tắt các cấu hình mở rộng khi chạy node.
                    </p>
                  </div>
                  <Button
                    icon={Plus}
                    className="w-[158px]"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                  >
                    Thêm tham số
                  </Button>
                  {menuOpen && (
                    <OptionalParameterMenu
                      form={form}
                      onClose={() => setMenuOpen(false)}
                      className="absolute top-full right-0 mt-cp-2"
                    />
                  )}
                </div>
                <OptionalParameterFields form={form} columns />
              </section>
              <hr className="border-cp-border" />
              <NodeTestPanel
                type={type}
                input={input}
                onInputChange={setInput}
                decision={decision}
                onDecisionChange={setDecision}
                result={test.result}
                changed={changed}
                running={running}
              />
            </>
          )}
          {tab === 'Đầu vào' && <JsonInput value={input} onChange={setInput} />}
          {tab === 'Đầu ra' && <JsonOutput output={test.result.output} />}
        </div>
      </section>
      <footer className="flex w-full max-w-[936px] flex-col gap-cp-3">
        <DraftNotice />
        <div className="flex flex-wrap gap-cp-3">
          <Button onClick={saveConfiguration}>Lưu cấu hình</Button>
          <Button
            variant="accent"
            icon={Play}
            onClick={runTest}
            disabled={running}
          >
            Chạy thử node
          </Button>
        </div>
        {saved === configuration && (
          <p role="status" className="text-body-s text-cp-success">
            Đã lưu cấu hình vào bản nháp.
          </p>
        )}
      </footer>
      <section className="flex w-full max-w-[936px] flex-col gap-cp-4 rounded-cp-md border border-cp-border bg-cp-surface p-cp-6">
        <h2 className="text-label-l">Trạng thái kiểm thử</h2>
        {definition.testStates.map((state) => (
          <p key={state} className="text-body-s text-cp-subtle">
            {state}
          </p>
        ))}
      </section>
    </main>
  );
}
