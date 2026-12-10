# OpenVoxel project page

[Project page](https://peterjohnsonhuang.github.io/openvoxel-pages/) · [Code](https://github.com/NVlabs/OpenVoxel) · [Paper](https://arxiv.org/abs/2601.09575)

## Reproduce the query flythroughs

The gallery uses `NVlabs/OpenVoxel` at commit `64537773be16ad1593de873801ecbe0d9fcbe047`, the default Qwen3-VL-8B-Instruct model, seed 9453, and the release shot list. After completing the [five-seed recipe](https://github.com/NVlabs/OpenVoxel/tree/64537773be16ad1593de873801ecbe0d9fcbe047#five-seed-comparison), run the following in the release checkout and the same shell. This produces all four scenes in one video. The page presents each scene as a separate clip.

```bash
python scripts/render_query_flythrough.py assets/openvoxel-query-shots-v2.json \
  outputs/query-flythrough.mp4 --output-root "$out/9453/Qwen3-VL-8B-Instruct" \
  --dataset-root "$ROOT/datasets/Ref-lerf" \
  --reconstruction-root "$ROOT/datasets/lerf_mask" --seed 9453
```

The method film uses the same run’s Ramen geometry, voxel groups, captions and retrieved IDs. Independently retraining the reconstruction can change the outputs.

The homepage orbit follows the Ramen seaweed query through a 107° arc. Both sides use the same moving camera. The left shows the voxel groups and the right highlights the retrieved voxels. The still poster shows two viewpoints 85° apart.
