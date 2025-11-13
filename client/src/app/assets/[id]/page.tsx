const AssetDetailPage = ({
  params,
}: {
  params: { id: string };
}) => {
  return (
    <div>
      <h1>Asset Detail - {params.id}</h1>
    </div>
  );
};

export default AssetDetailPage;
