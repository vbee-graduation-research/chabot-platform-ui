import { notFound } from 'next/navigation';
import NodeConfigurationScreen from '@/components/bot-builder/node-configuration/node-configuration-screen';
import { isNodeType } from '@/components/bot-builder/node-configuration/node-definitions';

export default async function NodeConfigurationPage({
  params,
}: PageProps<'/bot-builder/nodes/[nodeType]'>) {
  const { nodeType } = await params;
  if (!isNodeType(nodeType)) notFound();
  return <NodeConfigurationScreen type={nodeType} />;
}
