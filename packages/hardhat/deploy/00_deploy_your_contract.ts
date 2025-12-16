import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const deployYourContract: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("YourContract", {
    from: deployer,
    args: [], // ❗ Constructor yok
    log: true,
    autoMine: true, // localhost için faydalı
  });
};

export default deployYourContract;

deployYourContract.tags = ["YourContract"];
